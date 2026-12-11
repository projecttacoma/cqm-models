const { mongoose } = window;
const { Document: MongooseDocument } = mongoose;

class Document extends MongooseDocument {
  constructor(object, schema, ...args) {
    super(object, schema, ...args);
    Object.assign(this, schema.methods);
  }
}

mongoose.Document = Document;

module.exports = mongoose;
