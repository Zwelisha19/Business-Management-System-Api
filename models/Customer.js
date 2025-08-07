const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  contact: {
    type: String,
    required: [true, 'Please add a contact number'],
    match: [/^\d{10}$/, 'Contact number must be 10 digits']
  },
  address: {
    type: String,
    required: [true, 'Please add an address']
  },
  purchaseHistory: [{
    saleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Sale'
    },
    date: {
      type: Date,
      default: Date.now
    },
    amount: Number
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Customer', CustomerSchema);
