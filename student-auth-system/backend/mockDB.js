// Mock in-memory database for testing without MongoDB
let students = [];
let studentIdCounter = 1;

const mockDB = {
  // Find student by email
  findByEmail: async (email) => {
    return students.find(s => s.email.toLowerCase() === email.toLowerCase());
  },

  // Find student by ID
  findById: async (id) => {
    return students.find(s => s._id === id);
  },

  // Create new student
  create: async (studentData) => {
    const newStudent = {
      _id: String(studentIdCounter++),
      name: studentData.name,
      email: studentData.email,
      password: studentData.password,
      course: studentData.course,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    students.push(newStudent);
    return newStudent;
  },

  // Update student
  update: async (id, updateData) => {
    const index = students.findIndex(s => s._id === id);
    if (index !== -1) {
      students[index] = { ...students[index], ...updateData, updatedAt: new Date() };
      return students[index];
    }
    return null;
  },

  // Get all students
  getAll: async () => {
    return students;
  }
};

module.exports = mockDB;
