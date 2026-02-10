const Meeting = require("../model/meeting.model");

// CREATE
exports.createMeeting = async (data) => {
  return await Meeting.create(data);
};

// GET ALL
exports.getAllMeetings = async () => {
  return await Meeting.findAll();
};

// GET BY ID
exports.getMeetingById = async (id) => {
  return await Meeting.findByPk(id);
};

// UPDATE
exports.updateMeeting = async (id, data) => {
  const meeting = await Meeting.findByPk(id);
  if (!meeting) return null;
  return await meeting.update(data);
};

// DELETE
exports.deleteMeeting = async (id) => {
  const meeting = await Meeting.findByPk(id);
  if (!meeting) return null;
  await meeting.destroy();
  return true;
};
