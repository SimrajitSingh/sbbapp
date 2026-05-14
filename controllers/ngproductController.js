import NGProduct from '../models/ngproductModel.js';
import ProductProcess from '../models/productProcessModels.js';


// SAVE NG PRODUCT
export const saveNGProduct = async (req, res) => {
  try {

    const { userId, productId, stationId, defectDescription, remarks, suggestedAction } = req.body;

    if (!userId || !productId || !stationId || !defectDescription || !remarks) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: userId, productId, stationId, defectDescription, remarks"
      });
    }

    // Save NG record
    const ngResult = await NGProduct.saveNGProduct(
      userId,
      productId,
      stationId,
      defectDescription,
      remarks,
      suggestedAction || ''
    );

    // Save product process with NG status
    const processResult = await ProductProcess.saveProcess(
      userId,
      productId,
      stationId,
      2
    );

    return res.json({
      success: true,
      message: "NG product saved successfully",
      ngProductId: ngResult.id,
      processMessage: processResult.message
    });

  } catch (error) {

     console.error("Error saving NG product:", error);
  console.error("Error message:", error.message);  // ✅ add this
  console.error("Error code:", error.code);         // ✅ add this
  console.error("SQL:", error.sql);                 // ✅ add this

  return res.status(500).json({
    success: false,
    message: "Server error while saving NG product",
    error: error.message  // ✅ temporarily return error message
    });

  }
};


// SCAN NG PRODUCT
export const scanNGProduct = async (req, res) => {
  try {

    const { barcode } = req.body;

    if (!barcode) {
      return res.json({
        success: false,
        message: "Barcode is required"
      });
    }

    const product = await NGProduct.NGScan(barcode);

    if (!product.success) {
      return res.json(product);
    }

    res.json(product);

  } catch (error) {

    console.error("Scan error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during scan"
    });

  }
};

export const updateNGProduct = async (req, res) => {

  try {

    const { productId, defectDescription, remarks, suggestedAction } = req.body;

    let image1 = null;
    let image2 = null;
    let image3 = null;

    if (req.files && req.files.length > 0) {

      if (req.files[0]) image1 = req.files[0].filename;
      if (req.files[1]) image2 = req.files[1].filename;
      if (req.files[2]) image3 = req.files[2].filename;

    }

    const result = await NGProduct.updateNGProduct(
      productId,
      defectDescription,
      remarks,
      suggestedAction,
      image1,
      image2,
      image3
    );

    res.json(result);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error updating NG product"
    });

  }

};