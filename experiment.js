const jsPsych = initJsPsych({
  on_finish: function () {
    console.log(jsPsych.data.get().values());
  },
});

const timeline = [];

// 1. Greeting screen
const greeting = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <h1>Welcome!</h1>
    <p>Thank you for taking part in this study on Bangla sentence understanding.</p>
    <p>The session takes about 45 minutes.</p>
  `,
  choices: ["Get started"],
};
timeline.push(greeting);

// 2. Email screen
const emailForm = {
  type: jsPsychSurveyHtmlForm,
  preamble: "<h2>Before we begin</h2><p>Please enter your email address.</p>",
  html: `
    <p><input type="email" name="email" placeholder="you@example.com" required autofocus></p>
  `,
  data: { task: "email_entry" },
};
timeline.push(emailForm);

// Practice instructions
var practiceInstructions = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <h2>Practice</h2>
  <p>You will see a sentence and a picture.</p>
  <p>If the sentence correctly describes the picture, press <b>P</b>.</p>
  <p>If it does not, press <b>Q</b>.</p>
  <p>Let's try a couple of practice trials first.</p>
  `,
  choices: ["Start practice"],
};
timeline.push(practiceInstructions);

// 3. Practice trial + feedback
var practice1 = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <p>sab chele balloon dhore ache</p>
    <img src="images/practice1.png" width="400">
  `,
  choices: ['q', 'p'],
  trial_duration: 4000,
  data: { phase: 'practice', correct_response: 'p' }, // set this to match your actual picture
};
timeline.push(practice1);


// Practice trial 2
var practice2 = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <p>pratyēk-ṭā chele balloon dhore ache</p>
    <img src="images/practice1.png" width="400">
  `,
  choices: ['q', 'p'],
  trial_duration: 4000,
  data: { phase: 'practice', correct_response: 'q' }, // set this to match your actual picture
};
timeline.push(practice2);


// Task 2 practice instructions
var cardinalityInstructions = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <h2>Practice: How many?</h2>
    <p>You will briefly see a group of red circles, then it will disappear.</p>
    <p>Type in how many you saw.</p>
  `,
  choices: ["Start"],
};
timeline.push(cardinalityInstructions);

// Brief display of the scene
var cardinalityPractice = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `<img src="images/dots_practice.png" width="400">`,
  choices: "NO_KEYS",
  trial_duration: 1200, // shows for 1.2 seconds only
};
timeline.push(cardinalityPractice);

// Number response
var cardinalityResponse = {
  type: jsPsychSurveyHtmlForm,
  html: `<p><input type="number" name="estimate" min="0" required autofocus></p>`,
  data: { phase: 'practice', task: 'cardinality' },
};
timeline.push(cardinalityResponse);


// ============================================================
// TASK 1 - Truth-Value Judgment
// Per trial:
//   1) Fixation cross: 500 ms
//   2) Sentence + picture + P/Q instructions on one screen
//      Response ends the trial; max 4000 ms
//   3) Blank interval: 300 ms
// ============================================================

const truthJudgmentBlock = {
  timeline: [

    // 1) Fixation cross
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: '<div class="fixation">+</div>',
      choices: 'NO_KEYS',
      trial_duration: 500,
      data: {
        task: 'truth_judgment',
        phase: 'test',
        trial_type: 'fixation'
      }
    },

    // 2) Sentence + picture + response options on the SAME screen
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: jsPsych.timelineVariable('stimulus'),
      choices: ['p', 'q'],
      trial_duration: 4000,        // max response window
      response_ends_trial: true,   // trial ends as soon as P or Q is pressed
      data: {
        task: 'truth_judgment',
        phase: 'test',
        trial_type: 'test',
        quantifier: jsPsych.timelineVariable('quantifier'),
        item: jsPsych.timelineVariable('item')
      }
    },

    // 3) Blank interval before the next trial
    {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: '<div class="blank"></div>',
      choices: 'NO_KEYS',
      trial_duration: 300,
      data: {
        task: 'truth_judgment',
        phase: 'test',
        trial_type: 'blank'
      }
    }
  ],

  timeline_variables: [

    // ---------- সব (all) ----------

    {
      stimulus: `
        <p class="sentence">
          সব লাল বৃত্তগুলি নীল বৃত্তগুলির চেয়ে বড়।
        </p>

        <img
          src="./Images/item01_circles.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '01_circles'
    },

    {
      stimulus: `
        <p class="sentence">
          সব উজ্জ্বল নীল তারা হলুদ চাঁদের উপরে আছে।
        </p>

        <img
          src="./Images/item02_stars.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '02_stars'
    },

    {
      stimulus: `
        <p class="sentence">
          সব সবুজ বাক্সের উপর ছোট লাল বল রয়েছে।
        </p>

        <img
          src="./Images/item03_boxes.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '03_boxes'
    },

    {
      stimulus: `
        <p class="sentence">
          সব হলুদ ফুলের তিনটি করে পাঁপড়ি রয়েছে।
        </p>

        <img
          src="./Images/item04_flowers.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '04_flowers'
    },

    {
      stimulus: `
        <p class="sentence">
          সব কুকুরের পাশে একটি বাদামী হাড় রয়েছে।
        </p>

        <img
          src="./Images/item05_dogs.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '05_dogs'
    },

    {
      stimulus: `
        <p class="sentence">
          সব বিড়ালের সামনে একটি নীল বাটি রয়েছে।
        </p>

        <img
          src="./Images/item06_cats.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '06_cats'
    },

    {
      stimulus: `
        <p class="sentence">
          সব পাখি একটি কাঠের ডালে বসে আছে।
        </p>

        <img
          src="./Images/item07_birds.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '07_birds'
    },

    {
      stimulus: `
        <p class="sentence">
          সবগুলো নীল কাপ টেবিলের উপর সাজানো আছে।
        </p>

        <img
          src="./Images/item08_cups.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '08_cups'
    },

    {
      stimulus: `
        <p class="sentence">
          সবগুলো লাল বল বাক্সের বাইরে পড়ে আছে।
        </p>

        <img
          src="./Images/item09_redballs.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '09_redballs'
    },

    {
      stimulus: `
        <p class="sentence">
          সবগুলো হলুদ পেন্সিল বইটির পাশে রাখা আছে।
        </p>

        <img
          src="./Images/item10_pencils.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '10_pencils'
    },


    // ========================================================
    // প্রত্যেকটা / প্রতিটি (pratyek / each)
    // ========================================================

    {
      stimulus: `
        <p class="sentence">
          প্রত্যেকটা লাল বৃত্ত নীল বৃত্তের চেয়ে বড়ো।
        </p>

        <img
          src="./Images/item01_circles.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'pratyek',
      item: '01_circles'
    },

    {
      stimulus: `
        <p class="sentence">
          প্রত্যেকটা উজ্জ্বল নীল তারা হলুদ চাঁদের উপরে আছে।
        </p>

        <img
          src="./Images/item02_stars.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'pratyek',
      item: '02_stars'
    },

    {
      stimulus: `
        <p class="sentence">
          প্রত্যেকটা সবুজ বাক্সের উপর ছোট লাল বল রয়েছে।
        </p>

        <img
          src="./Images/item03_boxes.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'pratyek',
      item: '03_boxes'
    },

    {
      stimulus: `
        <p class="sentence">
          প্রত্যেকটা হলুদ ফুলের তিনটি করে পাঁপড়ি রয়েছে।
        </p>

        <img
          src="./Images/item04_flowers.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'pratyek',
      item: '04_flowers'
    },

    {
      stimulus: `
        <p class="sentence">
          প্রত্যেকটা কুকুরের পাশে একটি বাদামী হাড় রয়েছে।
        </p>

        <img
          src="./Images/item05_dogs.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'pratyek',
      item: '05_dogs'
    },

    {
      stimulus: `
        <p class="sentence">
          প্রত্যেকটা বিড়ালের সামনে একটি করে নীল বাটি রয়েছে।
        </p>

        <img
          src="./Images/item06_cats.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'pratyek',
      item: '06_cats'
    },

    {
      stimulus: `
        <p class="sentence">
          প্রত্যেকটা পাখি কাঠের একটি শাখায় বসে আছে।
        </p>

        <img
          src="./Images/item07_birds.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'pratyek',
      item: '07_birds'
    },

    {
      stimulus: `
        <p class="sentence">
          প্রতিটি নীল কাপ টেবিলের উপর সাজানো আছে।
        </p>

        <img
          src="./Images/item08_cups.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'pratyek',
      item: '08_cups'
    },

    {
      stimulus: `
        <p class="sentence">
          প্রতিটি লাল বল বাক্সের বাইরে পড়ে আছে।
        </p>

        <img
          src="./Images/item09_redballs.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'pratyek',
      item: '09_redballs'
    },

    {
      stimulus: `
        <p class="sentence">
          প্রতিটি হলুদ পেন্সিল বইটির পাশে রাখা আছে।
        </p>

        <img
          src="./Images/item10_pencils.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'pratyek',
      item: '10_pencils'
    },


    // ========================================================
    // Filler trials
    // ========================================================

    {
      stimulus: `
        <p class="sentence">
          অনেক পাখি ডাকছে।
        </p>

        <img
          src="./Images/filler01_birds_chirping.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'filler',
      item: 'filler01_birds_chirping'
    },

    {
      stimulus: `
        <p class="sentence">
          বেশিরভাগ মেয়ে মেলায় গেছে।
        </p>

        <img
          src="./Images/filler02_girls_fair.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'filler',
      item: 'filler02_girls_fair'
    },

    {
      stimulus: `
        <p class="sentence">
          কোনো কুকুর হাড় নিয়ে খেলছে না।
        </p>

        <img
          src="./Images/filler03_dogs_bones.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'filler',
      item: 'filler03_dogs_bones'
    },

    {
      stimulus: `
        <p class="sentence">
          পাঁচটা ছেলে মাঠে বল ধরে খেলছে।
        </p>

        <img
          src="./Images/filler04_five_boys_catch.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'filler',
      item: 'filler04_five_boys_catch'
    },

    {
      stimulus: `
        <p class="sentence">
          একখানা বই টেবিলে আছে।
        </p>

        <img
          src="./Images/filler05_book_table.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'filler',
      item: 'filler05_book_table'
    },

    {
      stimulus: `
        <p class="sentence">
          অল্প কয়েকটা তারা দেখা যাচ্ছে।
        </p>

        <img
          src="./Images/filler06_few_stars.png"
          width="400"
        >

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'filler',
      item: 'filler06_few_stars'
    }
  ],
  
 randomize_order: true
};

timeline.push(truthJudgmentBlock);

var cardinalityInstructions = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <h2>Task 2: How many?</h2>
    <p>You will briefly see a scene, then it will disappear.</p>
    <p>Report how many <b>target objects</b> you saw as accurately as you can.</p>
  `,
  choices: ["Start"],
};
timeline.push(cardinalityInstructions);

// ============================================================
// TASK 3: PRODUCTION
// Current version: 10 trials
// 5 distributive scenes + 5 collective scenes
// ============================================================

const productionTrials = [
  {
    trial_id: "prod_D1",
    pair_id: "pair_1",
    scene_type: "distributive",
    image: "Images/prod_D1_children_kites.png"
  },
  {
    trial_id: "prod_C1",
    pair_id: "pair_1",
    scene_type: "collective",
    image: "Images/prod_C1_children_table.png"
  },
  {
    trial_id: "prod_D2",
    pair_id: "pair_2",
    scene_type: "distributive",
    image: "Images/prod_D2_men_books.png"
  },
  {
    trial_id: "prod_C2",
    pair_id: "pair_2",
    scene_type: "collective",
    image: "Images/prod_C2_men_box.png"
  },
  {
    trial_id: "prod_D3",
    pair_id: "pair_3",
    scene_type: "distributive",
    image: "Images/prod_D3_rabbits_carrots.png"
  },
  {
    trial_id: "prod_C3",
    pair_id: "pair_3",
    scene_type: "collective",
    image: "Images/prod_C3_rabbits_basket.png"
  },
  {
    trial_id: "prod_D4",
    pair_id: "pair_4",
    scene_type: "distributive",
    image: "Images/prod_D4_children_puppet.png"
  },
  {
    trial_id: "prod_C4",
    pair_id: "pair_4",
    scene_type: "collective",
    image: "Images/prod_C4_man_puppet.png"
  },
  {
    trial_id: "prod_D5",
    pair_id: "pair_5",
    scene_type: "distributive",
    image: "Images/prod_D5_students_cleaning.png"
  },
  {
    trial_id: "prod_C5",
    pair_id: "pair_5",
    scene_type: "collective",
    image: "Images/prod_C5_students_toy.png"
  }
];
let productionAudioStream = null;
let productionRecorder = null;
let productionAudioChunks = [];
let productionRecordings = [];

function getProductionMimeType() {
  const formats = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/ogg;codecs=opus"
  ];

  for (const format of formats) {
    if (MediaRecorder.isTypeSupported(format)) {
      return format;
    }
  }

  return "";
}

async function requestProductionMicrophone() {
  if (!productionAudioStream) {
    productionAudioStream =
      await navigator.mediaDevices.getUserMedia({
        audio: true
      });
  }

  return productionAudioStream;
}

function startProductionRecording() {
  productionAudioChunks = [];

  const mimeType = getProductionMimeType();

  if (mimeType) {
    productionRecorder = new MediaRecorder(
      productionAudioStream,
      { mimeType: mimeType }
    );
  } else {
    productionRecorder = new MediaRecorder(
      productionAudioStream
    );
  }

  productionRecorder.ondataavailable = function(event) {
    if (event.data.size > 0) {
      productionAudioChunks.push(event.data);
    }
  };

  productionRecorder.start();
}

function stopProductionRecording() {
  return new Promise(function(resolve) {
    if (
      !productionRecorder ||
      productionRecorder.state === "inactive"
    ) {
      resolve(null);
      return;
    }

    const recorder = productionRecorder;

    recorder.onstop = function() {
      const audioBlob = new Blob(
        productionAudioChunks,
        {
          type: recorder.mimeType || "audio/webm"
        }
      );

      productionRecorder = null;
      resolve(audioBlob);
    };

    recorder.stop();
  });
}
const productionMicrophoneCheck = {
  type: jsPsychHtmlKeyboardResponse,

  stimulus: `
    <div class="production-container">
      <h2>Microphone check</h2>

      <p>
        In this task, you will describe pictures aloud.
      </p>

      <p>
        Please allow microphone access before continuing.
      </p>

      <button id="enable-production-microphone"
              class="production-button">
        Enable microphone
      </button>

      <p id="microphone-status"></p>
    </div>
  `,

  choices: "NO_KEYS",

  on_load: function() {
    const button = document.querySelector(
      "#enable-production-microphone"
    );

    const status = document.querySelector(
      "#microphone-status"
    );

    button.addEventListener("click", async function() {
      button.disabled = true;
      status.textContent = "Checking microphone...";

      try {
        await requestProductionMicrophone();

        status.textContent = "Microphone ready.";

        jsPsych.finishTrial({
          task: "production",
          phase: "microphone_check",
          microphone_ready: true
        });

      } catch (error) {
        console.error(error);

        button.disabled = false;

        status.textContent =
          "Microphone access was not granted. Check your browser settings.";
      }
    });
  }
};

timeline.push(productionMicrophoneCheck);
function makeProductionTrial(trial) {
  return {
    type: jsPsychHtmlKeyboardResponse,

    stimulus: `
      <div class="production-container">

        <p class="production-prompt">
          Please describe what you see in this picture.
        </p>

        <img
          src="${trial.image}"
          class="production-image"
          alt="Picture for description"
        >

        <button
          id="finish-production-description"
          class="production-button">
          Finish description
        </button>

      </div>
    `,

    choices: "NO_KEYS",

    data: {
      task: "production",
      phase: "test",
      trial_id: trial.trial_id,
      pair_id: trial.pair_id,
      scene_type: trial.scene_type,
      image: trial.image
    },

    on_load: function() {
      const button = document.querySelector(
        "#finish-production-description"
      );

      startProductionRecording();

      button.addEventListener("click", async function() {
        button.disabled = true;
        button.textContent = "Saving response...";

        const audioBlob =
          await stopProductionRecording();

        if (audioBlob) {
          productionRecordings.push({
            trial_id: trial.trial_id,
            pair_id: trial.pair_id,
            scene_type: trial.scene_type,
            blob: audioBlob
          });
        }

        jsPsych.finishTrial({
          task: "production",
          phase: "test",
          trial_id: trial.trial_id,
          pair_id: trial.pair_id,
          scene_type: trial.scene_type,
          image: trial.image,
          audio_recorded: Boolean(audioBlob)
        });
      });
    }
  };
}
const randomizedProductionTrials =
  jsPsych.randomization.shuffle([...productionTrials]);

const productionTestInstructions = {
  type: jsPsychHtmlButtonResponse,

  stimulus: `
    <div class="production-container">
      <h2>Production task</h2>

      <p>
        You will now describe ${productionTrials.length} pictures.
      </p>

      <p>
        Please describe each picture naturally in your own words.
      </p>
    </div>
  `,

  choices: ["Begin"]
};

timeline.push(productionTestInstructions);

randomizedProductionTrials.forEach(function(trial) {
  timeline.push(makeProductionTrial(trial));
});
async function downloadProductionRecordings() {
  const zip = new JSZip();

  const metadata = productionRecordings.map(function(recording) {
    const extension =
      recording.blob.type.includes("ogg")
        ? "ogg"
        : "webm";

    const fileName =
      `${recording.trial_id}.${extension}`;

    zip.file(fileName, recording.blob);

    return {
      trial_id: recording.trial_id,
      pair_id: recording.pair_id,
      scene_type: recording.scene_type,
      file_name: fileName
    };
  });

  zip.file(
    "production_metadata.json",
    JSON.stringify(metadata, null, 2)
  );

  const zipBlob = await zip.generateAsync({
    type: "blob"
  });

  const downloadURL =
    URL.createObjectURL(zipBlob);

  const link = document.createElement("a");

  link.href = downloadURL;
  link.download = "production_recordings.zip";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(downloadURL);
}
const saveProductionRecordings = {
  type: jsPsychHtmlKeyboardResponse,

  stimulus: `
    <div class="production-container">
      <h2>Production task complete</h2>

      <p>
        Click the button below to download the audio recordings.
      </p>

      <button
        id="download-production-recordings"
        class="production-button">
        Download recordings
      </button>

      <p id="download-status"></p>
    </div>
  `,

  choices: "NO_KEYS",

  on_load: function() {
    const button = document.querySelector(
      "#download-production-recordings"
    );

    const status = document.querySelector(
      "#download-status"
    );

    button.addEventListener("click", async function() {
      button.disabled = true;
      status.textContent = "Preparing download...";

      await downloadProductionRecordings();

      status.textContent = "Recordings downloaded.";

      if (productionAudioStream) {
        productionAudioStream
          .getTracks()
          .forEach(function(track) {
            track.stop();
          });
      }

      setTimeout(function() {
        jsPsych.finishTrial({
          task: "production",
          phase: "save_recordings",
          number_of_recordings:
            productionRecordings.length
        });
      }, 1000);
    });
  }
};

timeline.push(saveProductionRecordings);
const thankYouPage = {
  type: jsPsychHtmlButtonResponse,

  stimulus: `
    <div class="production-container">
      <h1>Thank you!</h1>

      <p>
        Thank you for taking part in this study.
      </p>

      <p>
        Your responses have been recorded successfully.
      </p>

      <p>
        You may now close this window.
      </p>
    </div>
  `,

  choices: ["Finish"],

  data: {
    task: "experiment",
    phase: "thank_you"
  }
};

timeline.push(thankYouPage);


jsPsych.run(timeline);