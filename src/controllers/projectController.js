const Project = require('../models/Project')
const User = require('../models/User')

// Get all projects
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate(
      'userId',
      'name email'
    )

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      success: false,
      message: 'Failed to fetch projects',
    })
  }
}

// Create project
const createProject = async (req, res) => {
  try {
    const {
      name,
      description,
      status,
      progress,
      userId,
    } = req.body

    if (!name || !description || !userId) {
      return res.status(400).json({
        success: false,
        message: 'Name, description and userId are required',
      })
    }

    const user = await User.findById(userId)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    const project = await Project.create({
      name,
      description,
      status,
      progress,
      userId,
    })

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: project,
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      success: false,
      message: 'Failed to create project',
    })
  }
}

module.exports = {
  getProjects,
  createProject,
}