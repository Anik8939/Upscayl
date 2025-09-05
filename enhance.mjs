// File: /api/enhance.mjs  (Your secure serverless backend)

// Using the 'replicate' library to talk to the AI model
import Replicate from "replicate";

export default async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    // Set up Replicate with your secret API key.
    // process.env.REPLICATE_API_TOKEN reads the key from your host's secure "environment variables".
    const replicate = new Replicate({
        auth: process.env.REPLICATE_API_TOKEN,
    });

    try {
        // Get the image data sent from the frontend
        const { imageUrl } = req.body;

        if (!imageUrl) {
            return res.status(400).json({ message: 'Image URL is required' });
        }

        // The specific AI model we want to use for image upscaling
        const model = "nightmareai/real-esrgan:42fed1c4974146d4d2414e2be2c523779c4758126a2c2c620ac215887d0d650d";
        
        // Tell Replicate to run the model on our image
        const output = await replicate.run(model, {
            input: {
                image: imageUrl
            }
        });

        // Send the URL of the new, enhanced image back to the frontend
        return res.status(200).json({ enhancedUrl: output });

    } catch (error) {
        console.error("Error calling Replicate API:", error);
        return res.status(500).json({ message: 'Failed to enhance image' });
    }
}
