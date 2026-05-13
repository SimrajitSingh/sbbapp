import ChecklistModel from '../models/checklistModels.js';

export const getChecklistByStation = async (req, res) => {
  try {
    const stationId = req.params.stationId;

    const checklist = await ChecklistModel.getChecklistByStation(stationId);

    res.json({
      success: true,
      data: checklist
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};