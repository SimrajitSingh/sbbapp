import Barcode from '../models/barcodeModels.js';

export const saveBarcode = async (req, res) => {
  try {
    const { barcode, categoryId, stationId } = req.body;

    const product = await Barcode.checkBarcode(barcode);

    // New barcode → insert first, then check station
    if (product.length === 0) {

      // NEW: If not station 1, reject immediately
      if (stationId !== 1) {
        return res.json({ status: "START_FROM_STATION_1" });
      }

      const insertResult = await Barcode.insertBarcode(barcode, categoryId);
      return res.json({
        status: "NEW",
        productid: insertResult.insertId
      });
    }

    // Existing product
    const productId = product[0].id;

    // Same station already processed?
    const sameStation = await Barcode.checkSameStationProcessed(productId, stationId);
    if (sameStation.length > 0) {
      return res.json({ status: "ALREADY_DONE" });
    }

    // Previous station processed?
    const prevStation = await Barcode.checkPreviousStationProcessed(productId, stationId);
    if (!prevStation) {
      return res.json({ status: "PREVIOUS_PENDING" });
    }

    return res.json({
      status: "ALLOW",
      productid: productId
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};