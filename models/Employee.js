// const mongoose = require('mongoose');

// const EmployeeSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: [true, 'Please add a name'],
//     trim: true
//   },
//   role: {
//     type: String,
//     enum: ['manager', 'sales', 'warehouse'],
//     required: [true, 'Please add a role']
//   },
//   email: {
//     type: String,
//     required: [true, 'Please add an email'],
//     unique: true,
//     trim: true,
//     match: [
//       /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
//       'Please add a valid email'
//     ]
//   },
//   phone: {
//     type: String,
//     required: [true, 'Please add a phone number'],
//     trim: true
//   },
//   attendance: [{
//     date: Date,
//     status: {
//       type: String,
//       enum: ['present', 'absent', 'late'],
//       default: 'present'
//     }
//   }],
// }, { timestamps: true });

// module.exports = mongoose.model('Employee', EmployeeSchema);






const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true,
    match: [/^[A-Za-z\s]+$/, 'Name must contain only letters']
  },
  surname: {
    type: String,
    required: [true, 'Please add a surname'],
    trim: true,
    match: [/^[A-Za-z\s]+$/, 'Surname must contain only letters']
  },
  role: {
    type: String,
    enum: ['manager', 'sales', 'warehouse'],
    required: [true, 'Please add a role']
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number'],
    trim: true,
    match: [/^\d{10}$/, 'Phone number must be exactly 10 digits']
  },
  attendance: [{
    date: Date,
    status: {
      type: String,
      enum: ['present', 'absent', 'late'],
      default: 'present'
    }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Employee', EmployeeSchema);
