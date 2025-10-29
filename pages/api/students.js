let students = [
  {
    id: 1,
    name: "John Doe",
    nis: "2025001",
    class: "X",
    major: "Science",
    class_name: "X",
  },
  {
    id: 2,
    name: "Jane Smith",
    nis: "2025002",
    class: "XI",
    major: "Math",
    class_name: "XI",
  },
  {
    id: 3,
    name: "Bob Johnson",
    nis: "2025003",
    class: "XII",
    major: "History",
    class_name: "XII",
  },
];

export default async function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(students);
  } else if (req.method === 'POST') {
    try {
      const payload = { ...req.body };
      if (payload.class) {
        payload.class_name = payload.class;
        delete payload.class;
      }

      const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
      const newStudent = { ...payload, id: newId };

      students.push(newStudent);

      console.log("Added student:", newStudent);

      res.status(200).json(newStudent);
    } catch (error) {
      console.error("Error adding student:", error.message);
      res.status(500).json({ error: "Failed to add student" });
    }
  } else if (req.method === 'PUT') {
    try {
      const { id } = req.query;
      if (!id) {
        return res.status(400).json({ error: "Student ID is required for update" });
      }

      const studentId = parseInt(id, 10);
      const studentIndex = students.findIndex(s => s.id === studentId);
      if (studentIndex === -1) {
        return res.status(404).json({ error: "Student not found" });
      }

      const payload = { ...req.body };
      if (payload.class) {
        payload.class_name = payload.class;
        delete payload.class;
      }

      students[studentIndex] = { ...students[studentIndex], ...payload };

      console.log("Updated student:", students[studentIndex]);

      res.status(200).json(students[studentIndex]);
    } catch (error) {
      console.error("Error updating student:", error.message);
      res.status(500).json({ error: "Failed to update student" });
    }
  } else if (req.method === 'DELETE') {
    try {
      const { id } = req.query;
      if (!id) {
        return res.status(400).json({ error: "Student ID is required for deletion" });
      }

      const studentId = parseInt(id, 10);
      const studentIndex = students.findIndex(s => s.id === studentId);
      if (studentIndex === -1) {
        return res.status(404).json({ error: "Student not found" });
      }

      const deletedStudent = students.splice(studentIndex, 1)[0];

      console.log("Deleted student:", deletedStudent);

      res.status(200).json(deletedStudent);
    } catch (error) {
      console.error("Error deleting student:", error.message);
      res.status(500).json({ error: "Failed to delete student" });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
