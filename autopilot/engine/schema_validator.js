const fs = require("fs");
const path = require("path");

const SUPPORTED_ANNOTATION_KEYWORDS = new Set([
  "$schema",
  "$id",
  "title",
  "description",
]);

const SUPPORTED_VALIDATION_KEYWORDS = new Set([
  "type",
  "const",
  "enum",
  "minLength",
  "pattern",
  "minimum",
  "maximum",
  "minItems",
  "items",
  "minProperties",
  "required",
  "properties",
  "additionalProperties",
]);

function getType(val) {
  if (val === null) return "null";
  if (Array.isArray(val)) return "array";
  return typeof val;
}

/**
 * Verifies upfront that a schema object only uses keywords explicitly supported
 * by this subset validator. Never silently ignores unknown keywords.
 */
function assertSupportedSchemaKeywords(schema, ptr = "$") {
  if (typeof schema === "boolean") {
    return;
  }
  if (!schema || typeof schema !== "object" || Array.isArray(schema)) {
    const err = new Error(`Invalid schema node at ${ptr}: expected object or boolean`);
    err.code = "INVALID_SCHEMA";
    throw err;
  }

  for (const [key, val] of Object.entries(schema)) {
    if (!SUPPORTED_ANNOTATION_KEYWORDS.has(key) && !SUPPORTED_VALIDATION_KEYWORDS.has(key)) {
      const err = new Error(
        `Unsupported JSON Schema keyword '${key}' at ${ptr}.${key}. This validator enforces a strict subset of JSON Schema and refuses to silently ignore unknown keywords.`
      );
      err.code = "UNSUPPORTED_SCHEMA_KEYWORD";
      err.keyword = key;
      throw err;
    }

    if (key === "properties" && val && typeof val === "object" && !Array.isArray(val)) {
      for (const [propName, propSchema] of Object.entries(val)) {
        assertSupportedSchemaKeywords(propSchema, `${ptr}.properties.${propName}`);
      }
    } else if (key === "items" && val !== undefined) {
      assertSupportedSchemaKeywords(val, `${ptr}.items`);
    } else if (key === "additionalProperties" && val !== undefined && typeof val !== "boolean") {
      assertSupportedSchemaKeywords(val, `${ptr}.additionalProperties`);
    }
  }
}

/**
 * Strict Subset JSON Schema Validator for AOER Autopilot project schemas.
 * Note: Intentionally NOT full JSON Schema Draft 2020-12 compliant; throws
 * UNSUPPORTED_SCHEMA_KEYWORD if an unimplemented keyword is encountered.
 */
function validateAgainstSchema(data, schema, ptr = "$", _checkedSchema = false) {
  if (!_checkedSchema) {
    assertSupportedSchemaKeywords(schema, ptr);
  }

  if (typeof schema === "boolean") {
    return schema ? [] : [`${ptr}: disallowed by false schema`];
  }

  const errors = [];

  if (schema.type !== undefined) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const actual = getType(data);
    const typeOk =
      allowed.includes(actual) ||
      (allowed.includes("integer") && actual === "number" && Number.isInteger(data));
    if (!typeOk) {
      errors.push(`${ptr}: expected type ${allowed.join("|")}, got ${actual}`);
      return errors;
    }
  }

  if (schema.const !== undefined && JSON.stringify(data) !== JSON.stringify(schema.const)) {
    errors.push(`${ptr}: expected const ${JSON.stringify(schema.const)}, got ${JSON.stringify(data)}`);
  }

  if (schema.enum !== undefined && !schema.enum.some((v) => JSON.stringify(v) === JSON.stringify(data))) {
    errors.push(`${ptr}: value ${JSON.stringify(data)} not in enum [${schema.enum.join(", ")}]`);
  }

  if (typeof data === "string") {
    if (schema.minLength !== undefined && data.length < schema.minLength) {
      errors.push(`${ptr}: length ${data.length} < minLength ${schema.minLength}`);
    }
    if (schema.pattern !== undefined && !new RegExp(schema.pattern).test(data)) {
      errors.push(`${ptr}: value "${data}" fails pattern /${schema.pattern}/`);
    }
  }

  if (typeof data === "number") {
    if (schema.minimum !== undefined && data < schema.minimum) {
      errors.push(`${ptr}: ${data} < minimum ${schema.minimum}`);
    }
    if (schema.maximum !== undefined && data > schema.maximum) {
      errors.push(`${ptr}: ${data} > maximum ${schema.maximum}`);
    }
  }

  if (Array.isArray(data)) {
    if (schema.minItems !== undefined && data.length < schema.minItems) {
      errors.push(`${ptr}: length ${data.length} < minItems ${schema.minItems}`);
    }
    if (schema.items !== undefined) {
      data.forEach((item, idx) => {
        errors.push(...validateAgainstSchema(item, schema.items, `${ptr}[${idx}]`, true));
      });
    }
  }

  if (data !== null && typeof data === "object" && !Array.isArray(data)) {
    const keys = Object.keys(data);
    if (schema.minProperties !== undefined && keys.length < schema.minProperties) {
      errors.push(`${ptr}: property count ${keys.length} < minProperties ${schema.minProperties}`);
    }
    if (schema.required) {
      for (const req of schema.required) {
        if (!(req in data)) {
          errors.push(`${ptr}: missing required field "${req}"`);
        }
      }
    }
    const definedProps = schema.properties || {};
    for (const [k, propSchema] of Object.entries(definedProps)) {
      if (k in data) {
        errors.push(...validateAgainstSchema(data[k], propSchema, `${ptr}.${k}`, true));
      }
    }
    if (schema.additionalProperties === false) {
      for (const k of keys) {
        if (!Object.prototype.hasOwnProperty.call(definedProps, k)) {
          errors.push(`${ptr}.${k}: additional property '${k}' is not allowed`);
        }
      }
    } else if (schema.additionalProperties && typeof schema.additionalProperties === "object") {
      for (const k of keys) {
        if (!Object.prototype.hasOwnProperty.call(definedProps, k)) {
          errors.push(
            ...validateAgainstSchema(data[k], schema.additionalProperties, `${ptr}.${k}`, true)
          );
        }
      }
    }
  }

  return errors;
}

function loadSchema(schemaRelPath) {
  const fullPath = path.isAbsolute(schemaRelPath) ? schemaRelPath : path.resolve(schemaRelPath);
  const parsed = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  assertSupportedSchemaKeywords(parsed, `$schema(${path.basename(fullPath)})`);
  return parsed;
}

function assertValidSchema(data, schemaOrPath, label = "JSON") {
  const schema = typeof schemaOrPath === "string" ? loadSchema(schemaOrPath) : schemaOrPath;
  const errors = validateAgainstSchema(data, schema);
  if (errors.length > 0) {
    const err = new Error(`${label} failed schema validation:\n - ${errors.slice(0, 10).join("\n - ")}`);
    err.code = "SCHEMA_VALIDATION_ERROR";
    err.validationErrors = errors;
    throw err;
  }
  return true;
}

module.exports = {
  SUPPORTED_ANNOTATION_KEYWORDS,
  SUPPORTED_VALIDATION_KEYWORDS,
  assertSupportedSchemaKeywords,
  validateAgainstSchema,
  loadSchema,
  assertValidSchema,
};
