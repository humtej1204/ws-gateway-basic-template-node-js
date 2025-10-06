import Ajv from "ajv";
import addFormats from "ajv-formats";
import addKeywords from "ajv-keywords";
import addErrors from "ajv-errors";

const ajv = new Ajv({ allErrors: true });

addFormats(ajv);
addKeywords(ajv);
addErrors(ajv);

export default ajv;
