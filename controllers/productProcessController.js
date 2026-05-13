import ProductProcess from '../models/productProcessModels.js';

export const saveProductProcess = async (req, res) => {
  try {
    const { userId, productId, stationId, stationStatus } = req.body;

    // Ensure all fields are provided
    if (!userId || !productId || !stationId || stationStatus === undefined) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    // Call saveProcess to insert or update the record
    const result = await ProductProcess.saveProcess(
      userId,
      productId,
      stationId,
      stationStatus
    );

    return res.json({
      success: result.success,
      message: result.message
    });

  } catch (error) {
    console.error("Error occurred while saving product process:", error);
    return res.status(500).json({
      success: false,
      message: "An unexpected server error occurred"
    });
  }
};