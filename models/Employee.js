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
const bcrypt = require('bcryptjs');

const EmployeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  surname: {
    type: String,
    required: [true, 'Please add a surname'],
    trim: true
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
password: {
    type: String,
    required: true,
    minlength: 8,
    select: false,
    match: [
      /^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])/,
      'Password must contain at least one letter, one number and one special character'
    ]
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

// Hash password
EmployeeSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
EmployeeSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Employee', EmployeeSchema);
