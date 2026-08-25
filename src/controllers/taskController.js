const Task = require('../models/Task')
const User = require('../models/User')
const Project = require('../models/Project')

// Get all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate('userId', 'name email')
      .populate('projectId', 'name description')

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    })
  } catch (error) {
    console.error('Get Tasks Error:', error)

    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks',
    })
  }
}

// Create task
const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      status,
      priority,
      progress,
      userId,
      projectId,
    } = req.body

    if (!title || !description || !userId || !projectId) {
      return res.status(400).json({
        success: false,
        message:
          'Title, description, userId and projectId are required',
      })
    }

    const user = await User.findById(userId)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    const project = await Project.findById(projectId)

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      })
    }

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      progress,
      userId,
      projectId,
    })

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    })
  } catch (error) {
    console.error('Create Task Error:', error)

    res.status(500).json({
      success: false,
      message: 'Failed to create task',
    })
  }
}

module.exports = {
  getTasks,
  createTask,
}