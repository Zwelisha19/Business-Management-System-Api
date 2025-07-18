const Task = require('../models/Task');
const asyncHandler = require('../utils/errorHandler');

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private (all roles)
exports.getTasks = asyncHandler(async (req, res, next) => {
  let query;
  
  // Managers and admins can see all tasks
  // Sales staff can only see their own tasks
  if (req.user.role === 'admin' || req.user.role === 'manager') {
    query = Task.find()
      .populate('assignedTo', 'name')
      .populate('assignedBy', 'name');
  } else {
    query = Task.find({ assignedTo: req.user._id })
      .populate('assignedTo', 'name')
      .populate('assignedBy', 'name');
  }

  const tasks = await query.sort({ deadline: 1 });
  res.status(200).json(tasks);
});

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private (admin, manager)
exports.createTask = asyncHandler(async (req, res, next) => {
  const { title, description, assignedTo, deadline } = req.body;

  const task = await Task.create({
    title,
    description,
    assignedTo,
    assignedBy: req.user._id,
    deadline
  });

  res.status(201).json(task);
});

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private (all roles)
exports.getTask = asyncHandler(async (req, res, next) => {
  const task = await Task.findById(req.params.id)
    .populate('assignedTo', 'name')
    .populate('assignedBy', 'name');

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Only allow access if user is admin/manager or the assigned employee
  if (req.user.role !== 'admin' && req.user.role !== 'manager' && 
      task.assignedTo._id.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to access this task');
  }

  res.status(200).json(task);
});

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private (admin, manager, assigned employee)
exports.updateTask = asyncHandler(async (req, res, next) => {
  let task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Only allow admin/manager or the assigned employee to update
  if (req.user.role !== 'admin' && req.user.role !== 'manager' && 
      task.assignedTo.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this task');
  }

  // Only admin/manager can change assignedTo and deadline
  if (req.user.role !== 'admin' && req.user.role !== 'manager') {
    if (req.body.assignedTo || req.body.deadline) {
      res.status(403);
      throw new Error('Not authorized to change assignment or deadline');
    }
  }

  task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  }).populate('assignedTo', 'name').populate('assignedBy', 'name');

  res.status(200).json(task);
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private (admin, manager)
exports.deleteTask = asyncHandler(async (req, res, next) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  await task.remove();
  res.status(200).json({ success: true, data: {} });
});

// @desc    Update task status
// @route   PATCH /api/tasks/:id/status
// @access  Private (assigned employee, admin, manager)
exports.updateTaskStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  let task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Only allow admin/manager or the assigned employee to update status
  if (req.user.role !== 'admin' && req.user.role !== 'manager' && 
      task.assignedTo.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this task');
  }

  task.status = status;
  await task.save();

  res.status(200).json(task);
});