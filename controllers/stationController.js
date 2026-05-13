import Station from '../models/stationModel.js';

export const getStationByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const station = await Station.getStationByUser(userId);
    res.json(station);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// NEW: Get all stations
export const getAllStations = async (req, res) => {
  try {
    const stations = await Station.getAllStations();
    res.json({ success: true, data: stations });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// NEW: Get product progress
export const getProductProgress = async (req, res) => {
  try {
    const { productId } = req.params;
    const progress = await Station.getProductProgress(productId);
    res.json({ success: true, data: progress });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};