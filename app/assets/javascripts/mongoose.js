const mongoose = require('mongoose');

class Document extends mongoose.Document {
  constructor(object, schema, ...args) {
    super(object, schema, ...args);
    Object.assign(this, schema.methods);
  }
}

const mongooseWithSchemaDocument = Object.create(mongoose);
mongooseWithSchemaDocument.Document = Document;

module.exports = mongooseWithSchemaDocument;
