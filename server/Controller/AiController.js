//1. for gemini
// const { GoogleGenAI } = require('@google/genai');
// const Pet = require('../Model/PetModel'); // Adjust path/filename if yours differs



// // 1. Initialize the Gemini client using the key from server/.env
// const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });


// const matchPets = async (req, res) => {
//   try {
//     // 2. Read quiz answers sent by the React frontend
//     const { livingSpace, dailyTime, hasKidsOrPets, experience, preferredType } = req.body;

//     // 3. Basic validation so we don't waste an AI API call on empty input
//     if (!livingSpace || !dailyTime || !hasKidsOrPets || !experience) {
//       return res.status(400).json({ error: 'Please answer all lifestyle questions.' });
//     }


//     // 4. Build a MongoDB query (pre-filter by preferredType if user picked one)(old)
//     // const query = { status: 'Approved' };
//     // if (preferredType && preferredType !== 'Any') {
//     //   query.type = preferredType;
//     // }


//     // 4. Build a case-insensitive MongoDB query (new)
//     const query = { status: /^approved$/i };
//     if (preferredType && preferredType !== 'Any') {
//       query.type = new RegExp(`^${preferredType}$`, 'i');
//     }

   



//     // 5. Fetch only the fields we need (saves tokens and reduces latency)
//     const pets = await Pet.find(query)
//       .select('_id name type age area justification filename')
//       .lean();

//     // 6. If no approved pets exist, return early instead of calling Gemini
//     if (!pets.length) {
//       return res.status(200).json({
//         matches: [],
//         message: 'No approved pets are currently available matching that type.',
//       });
//     }

//     // 7. Define the exact JSON structure Gemini MUST return
//     const responseSchema = {
//       type: 'OBJECT',
//       properties: {
//         matches: {
//           type: 'ARRAY',
//           items: {
//             type: 'OBJECT',
//             properties: {
//               petId: { type: 'STRING' },
//               score: { type: 'NUMBER' },
//               reason: { type: 'STRING' },
//             },
//             required: ['petId', 'score', 'reason'],
//           },
//         },
//       },
//       required: ['matches'],
//     };

//     // 8. Build the prompt combining user answers + real MongoDB records
//     const prompt = `
//       You are a helpful pet adoption matchmaker for PawFinds.
//       Analyze the user's lifestyle and rank up to 3 best-matching pets ONLY from the available pets list below.

//       User Lifestyle:
//       - Living Space: ${livingSpace}
//       - Daily Free Time: ${dailyTime}
//       - Kids or Other Pets at Home: ${hasKidsOrPets}
//       - Experience Level: ${experience}
//       - Preferred Type: ${preferredType || 'Any'}

//       Available Pets (JSON):
//       ${JSON.stringify(pets)}

//       Rules:
//       - Return up to 3 matches ordered from highest score to lowest.
//       - "score" must be an integer between 1 and 100.
//       - "petId" must match an exact "_id" from the Available Pets list. Never invent IDs.
//       - "reason" must be 1-2 friendly sentences explaining why this pet fits the user's lifestyle.
//     `;

//     // 9. Call Gemini with Structured JSON Output enabled
//     const response = await ai.models.generateContent({
//       model: 'gemini-3.8-flash',
//       contents: prompt,
//       config: {
//         responseMimeType: 'application/json',
//         responseJsonSchema: responseSchema,
//       },
//     });

//     // 10. Parse the guaranteed JSON string into a JS object
//     const parsed = JSON.parse(response.text);

//     // 11. Create a fast lookup Map so we can attach full pet data to each match
//     const petMap = new Map(pets.map((pet) => [pet._id.toString(), pet]));

//     // 12. Enrich AI matches with real DB objects & filter out any hallucinated IDs
//     const enrichedMatches = (parsed.matches || [])
//       .map((match) => {
//         const petData = petMap.get(match.petId);
//         if (!petData) return null; // Safety guard against invalid IDs
//         return {
//           petId: match.petId,
//           score: match.score,
//           reason: match.reason,
//           pet: petData,
//         };
//       })
//       .filter(Boolean);

//     return res.status(200).json({ matches: enrichedMatches });
//   } catch (error) {
//     console.error('AI Matchmaker Error:', error);
//     return res.status(500).json({ error: 'Failed to generate pet matches. Please try again.' });
//   }
// };

// module.exports = { matchPets };



// 2. for openAI
// const OpenAI = require('openai');
// const Pet = require('../Model/PetModel');

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const matchPets = async (req, res) => {
//   try {
//     const {
//       livingSpace = 'Apartment',
//       dailyTime = '1-2 hours',
//       hasKidsOrPets = 'No',
//       experience = 'First-time owner',
//       preferredType = 'Any',
//     } = req.body;

//     // 1. Build MongoDB query (only Approved pets)
//     const query = { status: 'Approved' };
//     if (preferredType && preferredType !== 'Any') {
//       query.type = preferredType;
//     }

//     // 2. Fetch public pet fields only (exclude email/phone for privacy & token savings)
//     const pets = await Pet.find(query)
//       .select('_id name type age area justification filename')
//       .lean();

//     // 3. Return early if no matching approved pets exist
//     if (!pets.length) {
//       return res.status(200).json({
//         matches: [],
//         message: 'No approved pets match your selected pet type right now.',
//       });
//     }

//     // 4. Prepare pet list for the AI prompt
//     const petListForAI = pets.map((pet) => ({
//       petId: pet._id.toString(),
//       name: pet.name,
//       type: pet.type,
//       age: pet.age,
//       area: pet.area,
//       description: pet.justification,
//     }));

//     // 5. Call OpenAI Responses API with strict JSON schema output
//     const response = await client.responses.create({
//       model:'gpt-4o',
//       instructions:
//         'You are a pet adoption matchmaker for PawFinds. Compare the user lifestyle answers against the provided list of approved pets and return up to 3 best matches, sorted from highest to lowest score (1-100). Use only petId values from the provided list. Give a concise, helpful 1-2 sentence reason for each match.',
//       input: JSON.stringify({
//         userPreferences: {
//           livingSpace,
//           dailyTime,
//           hasKidsOrPets,
//           experience,
//           preferredType,
//         },
//         availablePets: petListForAI,
//       }),
//       text: {
//         format: {
//           type: 'json_schema',
//           name: 'pet_matches',
//           strict: true,
//           schema: {
//             type: 'object',
//             properties: {
//               matches: {
//                 type: 'array',
//                 items: {
//                   type: 'object',
//                   properties: {
//                     petId: { type: 'string' },
//                     score: { type: 'number' },
//                     reason: { type: 'string' },
//                   },
//                   required: ['petId', 'score', 'reason'],
//                   additionalProperties: false,
//                 },
//               },
//             },
//             required: ['matches'],
//             additionalProperties: false,
//           },
//         },
//       },
//     });

//     const parsed = JSON.parse(response.output_text);
//     const rawMatches = Array.isArray(parsed.matches) ? parsed.matches : [];

//     // 6. Validate every returned petId against real MongoDB records (prevents hallucinations)
//     const petMap = new Map(pets.map((pet) => [pet._id.toString(), pet]));

//     const validatedMatches = rawMatches
//       .map((match) => {
//         const realPet = petMap.get(match.petId);
//         if (!realPet) return null;

//         return {
//           petId: match.petId,
//           score: match.score,
//           reason: match.reason,
//           pet: {
//             _id: realPet._id,
//             name: realPet.name,
//             type: realPet.type,
//             age: realPet.age,
//             area: realPet.area,
//             filename: realPet.filename,
//           },
//         };
//       })
//       .filter(Boolean)
//       .slice(0, 3);

//     return res.status(200).json({ matches: validatedMatches });
//   } catch (error) {
//     console.error('AI Matchmaker Error:', error);
//     return res.status(500).json({
//       error: 'Failed to generate AI pet matches. Please try again later.',
//     });
//   }
// };

// module.exports = { matchPets };

//2. OPENAI with comments

const OpenAI = require('openai');
const Pet = require('../Model/PetModel');

// OpenAI client initialize karo .env file ki API key se
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// User ki lifestyle preferences ke hisaab se best pets recommend karne ka controller
const matchPets = async (req, res) => {
  try {
    // Frontend se user ke answers nikalo; agar koi field na aaye to default value use hogi
    const {
      livingSpace = 'Apartment',
      dailyTime = '1-2 hours',
      hasKidsOrPets = 'No',
      experience = 'First-time owner',
      preferredType = 'Any',
    } = req.body;

    // Step 1: MongoDB filter query banao (sirf 'Approved' pets hi match hone chahiye)
    const query = { status: 'Approved' };
    // Agar user ne 'Any' ke alawa koi specific type (jaise Dog, Cat) chuna hai, to filter add karo
    if (preferredType && preferredType !== 'Any') {
      query.type = preferredType;
    }

    // Step 2: Sirf public fields fetch karo (email/phone hata kar privacy bachti hai aur AI tokens kam lagte hain)
    // .lean() Mongoose document ke bajaye plain JavaScript objects return karta hai (faster hota hai)
    const pets = await Pet.find(query)
      .select('_id name type age area justification filename')
      .lean();

    // Step 3: Agar koi approved pet available hi na ho, to AI call kiye bina wahin response bhej do
    if (!pets.length) {
      return res.status(200).json({
        matches: [],
        message: 'No approved pets match your selected pet type right now.',
      });
    }

    // Step 4: Database pets ko clean format mein badlo jo AI ko prompt mein bheja jayega
    // _id ko string mein convert kiya hai aur 'justification' ko AI ke liye 'description' naam diya hai
    const petListForAI = pets.map((pet) => ({
      petId: pet._id.toString(),
      name: pet.name,
      type: pet.type,
      age: pet.age,
      area: pet.area,
      description: pet.justification,
    }));

    // Step 5: OpenAI Responses API ko call karo aur strict JSON schema mein output maango
    // strict: true se ensure hota hai ki AI exact yahi structure return kare ({ matches: [...] })
    const response = await client.responses.create({
      model: 'gpt-4o',
      // AI ko uska role aur rules samjhao (top 3 matches, score 1-100, sirf diye gaye petId use karna)
      instructions:
        'You are a pet adoption matchmaker for PawFinds. Compare the user lifestyle answers against the provided list of approved pets and return up to 3 best matches, sorted from highest to lowest score (1-100). Use only petId values from the provided list. Give a concise, helpful 1-2 sentence reason for each match.',
      // User ke answers aur available pets ki list JSON string bana kar AI ko bhejo
      input: JSON.stringify({
        userPreferences: {
          livingSpace,
          dailyTime,
          hasKidsOrPets,
          experience,
          preferredType,
        },
        availablePets: petListForAI,
      }),
      // Output format define karo: sirf { matches: [{ petId, score, reason }] } format allow hai
      text: {
        format: {
          type: 'json_schema',
          name: 'pet_matches',
          strict: true,
          schema: {
            type: 'object',
            properties: {
              matches: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    petId: { type: 'string' },
                    score: { type: 'number' },
                    reason: { type: 'string' },
                  },
                  required: ['petId', 'score', 'reason'],
                  additionalProperties: false, // Koi extra field allowed nahi
                },
              },
            },
            required: ['matches'],
            additionalProperties: false,
          },
        },
      },
    });

    // AI se mile JSON text ko JavaScript object mein parse karo
    const parsed = JSON.parse(response.output_text);
    const rawMatches = Array.isArray(parsed.matches) ? parsed.matches : [];

    // Step 6: Fast lookup ke liye petId -> petObject ka Map banao
    // Isse validate karte waqt AI ke hallucinated (fake) petIds filter ho jate hain
    const petMap = new Map(pets.map((pet) => [pet._id.toString(), pet]));

    // Har AI match ko asli MongoDB pet record ke saath check aur combine karo
    const validatedMatches = rawMatches
      .map((match) => {
        const realPet = petMap.get(match.petId);
        // Agar AI ne koi galat/fake petId de diya, to use ignore (null) kar do
        if (!realPet) return null;

        // Valid match ke saath pet ki display details (including filename) attach karke return karo
        return {
          petId: match.petId,
          score: match.score,
          reason: match.reason,
          pet: {
            _id: realPet._id,
            name: realPet.name,
            type: realPet.type,
            age: realPet.age,
            area: realPet.area,
            filename: realPet.filename,
          },
        };
      })
      .filter(Boolean) // Saari null entries hata do
      .slice(0, 3);    // Safety limit: maximum 3 hi matches bhejo

    // Final validated matches frontend ko bhej do
    return res.status(200).json({ matches: validatedMatches });
  } catch (error) {
    // Agar OpenAI API fail ho ya koi unexpected error aaye
    console.error('AI Matchmaker Error:', error);
    return res.status(500).json({
      error: 'Failed to generate AI pet matches. Please try again later.',
    });
  }
};

// POST /ai/chat
const chatWithAI = async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Keep only the last 10 messages to save tokens and keep replies fast
    const recentHistory = Array.isArray(history) ? history.slice(-10) : [];

    const messages = [
      {
        role: 'system',
        content: `You are PawFinds Assistant, a friendly, helpful AI chatbot for the PawFinds pet adoption platform.
You can answer general questions about:
- How PawFinds works (browsing approved pets, submitting an adoption form, listing a pet for adoption, using the AI Pet Matchmaker)
- General pet care, feeding, training, grooming, and basic adoption preparation
- General everyday questions in a concise, warm tone
Keep replies short, clear, and practical. For urgent medical or emergency pet issues, advise visiting a local vet.`,
      },
      ...recentHistory.map((msg) => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: String(msg.content || ''),
      })),
      { role: 'user', content: message.trim() },
    ];

    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini', // or whichever model you already use in matchPets
      messages,
      max_tokens: 100,
      temperature: 0.7,
    });

    const reply =
      completion.choices?.[0]?.message?.content?.trim() ||
      "Sorry, I couldn't generate a response right now.";

    res.status(200).json({ reply });
  } catch (error) {
    res.status(500).json({ error:error.message|| 'Failed to get AI response. Please try again.' });
  }
};


module.exports = { matchPets, chatWithAI };