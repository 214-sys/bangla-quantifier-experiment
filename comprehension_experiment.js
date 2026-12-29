



const EXPERIMENT_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzohNPp0Zn45UyORCQiev6o7lUOLPe5i-TVQnvS7UAQo4jFU8qlzA7m9C_z_oPW6asrRg/exec";

const participantID =
  new URLSearchParams(window.location.search).get("id");


  
function saveExperimentData() {
  if (!participantID || !/^P\d+$/.test(participantID)) {
    console.error("Missing or invalid participant ID.");
    return;
  }

  const allData = jsPsych.data.get().values();

  // Save only actual test responses, not fixation or blank screens.
  const tvjData = allData.filter(function (d) {
    return d.task === "truth_judgment" &&
           d.phase === "test" &&
           d.trial_type === "test";
  });

  // Save only numeric answers, not sentence or image-display stages.
  const cardinalityData = allData.filter(function (d) {
    return d.task === "cardinality" &&
           d.phase === "test" &&
           d.trial_part === "response";
  });

  function formatTrials(data) {
    return data.map(function (d, index) {
      return {
        trial_index: index + 1,
        trial_type: d.trial_part || d.trial_type || "",
        stimulus: d.item || d.trial_id || d.image || "",
        response: d.estimate !== undefined
          ? d.estimate
          : (d.response !== undefined ? d.response : ""),
        correct: d.correct ?? "",
        rt: d.rt ?? "",
        quantifier: d.quantifier ?? "",
        item: d.item ?? "",
        trial_id: d.trial_id ?? "",
        array_id: d.array_id ?? "",
        set_size: d.set_size ?? "",
        target_count: d.target_count ?? "",
        absolute_error: d.absolute_error ?? "",
        signed_error: d.signed_error ?? "",
        raw_data: d
      };
    });
  }

  function sendTaskData(taskName, data) {
    if (data.length === 0) {
      console.warn("No trials to save for:", taskName);
      return;
    }

    const payload = {
      participant_id: participantID,
      task: taskName,
      trials: formatTrials(data)
    };

    fetch(EXPERIMENT_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload),
      keepalive: true
    }).then(function () {
      console.log("Data submission attempted for:", taskName);
    }).catch(function (error) {
      console.error("Data submission failed:", taskName, error);
    });
  }

  sendTaskData("TVJ", tvjData);
  sendTaskData("Cardinality estimation", cardinalityData);
}
 
  
const jsPsych = initJsPsych({
  show_progress_bar: true,
  message_progress_bar: "Study progress",
  auto_update_progress_bar: true,

  on_finish: function() {
    console.log(jsPsych.data.get().values());
    saveExperimentData();
  }
});



const timeline = [];

// 1. Greeting screen
const greeting = {
  type: jsPsychHtmlButtonResponse,

  stimulus: `
    <div class="landing-content">
      <h1 class="landing-title">Welcome!</h1>

      <p class="landing-subtitle">
        Thank you for taking part in this study.
      </p>
      <p class="landing-duration">
        The session takes about 30 minutes.
      </p>
   <p class="landing-title-bangla" lang="bn">
        স্বাগতম!
      </p>   
      <p class="landing-subtitle landing-subtitle-bangla" lang="bn">
        এই গবেষণায় অংশগ্রহণ করার জন্য আপনাকে ধন্যবাদ।
      </p>
      <p class="landing-duration landing-duration-bangla" lang="bn">
        এই সেশনটি সম্পন্ন করতে প্রায় ৩০ মিনিট সময় লাগবে।
      </p>
    </div>
  `,

  choices: ["Get started-শুরু করা যাক।"],

  on_load: function () {
    document.body.classList.add("landing-active");
  },

  on_finish: function () {
    document.body.classList.remove("landing-active");
  }
};

timeline.push(greeting);


// 2. Email screen
const emailForm = {
  type: jsPsychSurveyHtmlForm,
  preamble:`
    <h2 lang="en">Before we begin</h2>

    <p lang="en">
      Please enter your email address.
    </p>

    <h2 class="instruction-bangla" lang="bn">
      শুরু করার আগে
    </h2>

    <p class="instruction-bangla" lang="bn">
      অনুগ্রহ করে আপনার ইমেল লিখুন।
    </p>
  `,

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
    <h2 lang="en">Practice</h2>

    <p lang="en">
      You will see a sentence and a picture.
      They will remain on the screen for up to 4 seconds.
  
      If the sentence correctly describes the picture,
      press <b>P</b> on your keyboard.
  
      If it does not correctly describe the picture,
      press <b>Q</b> on your keyboard.
    
      Let's try a couple of practice trials first.
    </p>

    <h2 class="instruction-bangla" lang="bn">
      অনুশীলন
    </h2>

    <p class="instruction-bangla" lang="bn">
      আপনি একটি বাক্য এবং একটি ছবি দেখতে পাবেন।
       সর্বোচ্চ চার সেকেন্ড পর্যন্ত,
      বাক্য ও ছবিটি পর্দায় থাকবে।
      বাক্যটি যদি ছবিটিকে সঠিকভাবে বর্ণনা করে,
      তাহলে কি-বোর্ডে <b>P</b>  টিপুন।
      বাক্যটি যদি ছবিটিকে সঠিকভাবে বর্ণনা না করে,
      তাহলে কি-বোর্ডে <b>Q</b> টিপুন।
      প্রথমে আমরা দুটি অনুশীলনী ট্রায়াল করব।
    </p>
  `,
  choices: ["Start practice"],
};
timeline.push(practiceInstructions);

// 3. Practice trial + feedback
var practice1 = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <p>sab chele balloon dhore ache</p>
    <div class="image-frame">
  <img
    src="Images/practice1.png"
    class="practice-image"
    alt="Practice scene"
  >
</div>
  `,
  choices: ['q', 'p'],
  trial_duration: 4500,
  data: { phase: 'practice', correct_response: 'p' }, // set this to match your actual picture
};
timeline.push(practice1);


// Practice trial 2
var practice2 = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <p>pratyēk-ṭā chele balloon dhore ache</p>
    <div class="image-frame">
  <img
    src="Images/practice1.png"
    class="practice-image"
    alt="Practice scene"
  >
</div>
  `,
  choices: ['q', 'p'],
  trial_duration: 4500,
  data: { phase: 'practice', correct_response: 'q' }, // set this to match your actual picture
};
timeline.push(practice2);

// Let's start screen (before the main task)
var letsStartScreen = {
  type: jsPsychHtmlButtonResponse,

  stimulus: `
    <div class="start-screen">

      <h1 lang="en">Let's start!</h1>

      <h1 class="instruction-bangla" lang="bn">
        শুরু করা যাক!
      </h1>

    </div>
  `,

  choices: ["Let's start"],

  on_load: function () {
    document.body.classList.add("start-screen-active");
  },

  on_finish: function () {
    document.body.classList.remove("start-screen-active");
  }
};

timeline.push(letsStartScreen);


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
      trial_duration: 250,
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
      trial_duration: 4500,        // max response window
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

        <div class="image-frame">
  <img
    src="./Images/item01_circles.png"
    class="tvj-image"
    alt="Circle scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/item02_stars.jpg"
    class="tvj-image"
    alt="Star scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/item03_boxes.jpg"
    class="tvj-image"
    alt="Box scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/item04_flowers.jpg"
    class="tvj-image"
    alt="Flower scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/item05_dogs.jpg"
    class="tvj-image"
    alt="Dog scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/item06_cats.jpg"
    class="tvj-image"
    alt="Cat scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/item07_birds.jpg"
    class="tvj-image"
    alt="Bird scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/item08_cups.jpg"
    class="tvj-image"
    alt="Cup scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/item09_balls.png"
    class="tvj-image"
    alt="Red ball scene"
  >
</div>

        <p class="prompt">
          Press <b>P</b> for TRUE and <b>Q</b> for FALSE.
        </p>
      `,
      quantifier: 'sab',
      item: '09_balls'
    },

    {
      stimulus: `
        <p class="sentence">
          সবগুলো হলুদ পেন্সিল বইটির পাশে রাখা আছে।
        </p>

        <div class="image-frame">
  <img
    src="./Images/item10_pencils.jpg"
    class="tvj-image"
    alt="Pencil scene"
  >
</div>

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

   // ---------- প্রত্যেকটা / প্রতিটি (pratyek) ----------

{
  stimulus: `
    <p class="sentence">প্রত্যেকটা ছেলে দুটি বেলুন ধরে আছে।</p>
    <div class="image-frame">
      <img src="./Images/item001_boys_%26_balloons.jpg" class="tvj-image" alt="Boys holding balloons">
    </div>
    <p class="prompt">Press <b>P</b> for TRUE and <b>Q</b> for FALSE.</p>
  `,
  quantifier: 'pratyek',
  item: '01_boys_balloons'
},

{
  stimulus: `
    <p class="sentence">প্রত্যেক বাদামি ঘোড়া একজন ঘোড়সওয়ারকে বহন করছে।</p>
    <div class="image-frame">
      <img src="./Images/item002_Horses.jpg" class="tvj-image" alt="Horses with riders">
    </div>
    <p class="prompt">Press <b>P</b> for TRUE and <b>Q</b> for FALSE.</p>
  `,
  quantifier: 'pratyek',
  item: '02_horses'
},

{
  stimulus: `
    <p class="sentence">প্রত্যেকটা কালো বিড়াল দুটি ইঁদুর তাড়া করছে।</p>
    <div class="image-frame">
      <img src="./Images/item003_mice.jpg" class="tvj-image" alt="Cats chasing mice">
    </div>
    <p class="prompt">Press <b>P</b> for TRUE and <b>Q</b> for FALSE.</p>
  `,
  quantifier: 'pratyek',
  item: '03_mice'
},

{
  stimulus: `
    <p class="sentence">প্রতিটি সাদা ভেড়া একটি বেড়ার সামনে দাঁড়িয়ে আছে।</p>
    <div class="image-frame">
      <img src="./Images/item004_sheep.jpg" class="tvj-image" alt="Sheep standing in front of a fence">
    </div>
    <p class="prompt">Press <b>P</b> for TRUE and <b>Q</b> for FALSE.</p>
  `,
  quantifier: 'pratyek',
  item: '04_sheep'
},

{
  stimulus: `
    <p class="sentence">প্রত্যেকটা কৃষক দুটি মুরগিকে খাওয়াচ্ছে।</p>
    <div class="image-frame">
      <img src="./Images/item005_farmers.jpg" class="tvj-image" alt="Farmers feeding chickens">
    </div>
    <p class="prompt">Press <b>P</b> for TRUE and <b>Q</b> for FALSE.</p>
  `,
  quantifier: 'pratyek',
  item: '05_farmers'
},

{
  stimulus: `
    <p class="sentence">প্রত্যেকটা মেয়ে একটি সাইকেল চালাচ্ছে।</p>
    <div class="image-frame">
      <img src="./Images/item006_cycles.jpg" class="tvj-image" alt="Girls riding bicycles">
    </div>
    <p class="prompt">Press <b>P</b> for TRUE and <b>Q</b> for FALSE.</p>
  `,
  quantifier: 'pratyek',
  item: '06_cycles'
},

{
  stimulus: `
    <p class="sentence">প্রত্যেকটা লাল আপেল একটি ডালের সাথে ঝুলছে।</p>
    <div class="image-frame">
      <img src="./Images/item007_apples.jpg" class="tvj-image" alt="Apples hanging from a branch">
    </div>
    <p class="prompt">Press <b>P</b> for TRUE and <b>Q</b> for FALSE.</p>
  `,
  quantifier: 'pratyek',
  item: '07_apples'
},

{
  stimulus: `
    <p class="sentence">প্রত্যেক ছোট হাঁস মা হাঁসের পিছু পিছু চলছে।</p>
    <div class="image-frame">
      <img src="./Images/item008_duck.jpg" class="tvj-image" alt="Ducklings following a mother duck">
    </div>
    <p class="prompt">Press <b>P</b> for TRUE and <b>Q</b> for FALSE.</p>
  `,
  quantifier: 'pratyek',
  item: '08_duck'
},

{
  stimulus: `
    <p class="sentence">প্রত্যেকটা ছোট ব্যাঙ একটি সবুজ পাতার উপর বসে আছে।</p>
    <div class="image-frame">
      <img src="./Images/item009_frogs.jpg" class="tvj-image" alt="Small frogs sitting on a green leaf">
    </div>
    <p class="prompt">Press <b>P</b> for TRUE and <b>Q</b> for FALSE.</p>
  `,
  quantifier: 'pratyek',
  item: '09_frogs'
},

{
  stimulus: `
    <p class="sentence">প্রতিটি হাতি একটি কাঠ তুলে ধরেছে।</p>
    <div class="image-frame">
      <img src="./Images/item0010_elephants.jpg" class="tvj-image" alt="Elephants lifting logs">
    </div>
    <p class="prompt">Press <b>P</b> for TRUE and <b>Q</b> for FALSE.</p>
  `,
  quantifier: 'pratyek',
  item: '10_elephants'
}
,


    // ========================================================
    // Filler trials
    // ========================================================

    {
      stimulus: `
        <p class="sentence">
          অনেক পাখি ডাকছে।
        </p>

        <div class="image-frame">
  <img
    src="./Images/filler01_birds_chirping.png"
    class="tvj-image"
    alt="Bird scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/filler02_girls_fair.png"
    class="tvj-image"
    alt="Girl scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/filler03_dogs_bones.png"
    class="tvj-image"
    alt="Dog scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/filler04_five_boys_catch.png"
    class="tvj-image"
    alt="Boy scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/filler05_book_table.png"
    class="tvj-image"
    alt="Book scene"
  >
</div>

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

        <div class="image-frame">
  <img
    src="./Images/filler06_few_stars.png"
    class="tvj-image"
    alt="Star scene"
  >
</div>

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
// ============================================================
// TASK 2: CARDINALITY ESTIMATION
// 18 trials
// 3 set sizes × 2 quantifiers × 3 repetitions
// ============================================================

// Task 2 practice instructions
var cardinalityInstructions = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <h2>Practice: How many red circles do you see?</h2>
    <p>You will briefly see an image with many shapes, then it will disappear.
   You will have to type in how many red circles you saw.
    Please count only the red circles, and ignore all other shapes.</p>

 <h2 class="instruction-bangla" lang="bn">অনুশীলন: পরের ছবিটিতে আপনি ক'টা লাল বৃত্য দেখতে পেয়েছেন?</h2>   
 <p class="instruction-bangla" lang="bn"আপনার স্ক্রিনে খুব অল্প সময়ের জন্য একটি করে ছবি আসবে এবং তাতে অনেকগুলো রকমের আকার দেখতে পাবেন। তার মধ্যে কিছু লাল বৃত্য থাকবে যা আপনাকে গুনতে হবে। তারপর আপনাকে জিগেশ করা হবে আপনি কটা লাল বৃত্য দেখেছেন এবং সেটা আপনি লিখে দেবেন। </p>
  `,
  choices: ["Start"],
};
timeline.push(cardinalityInstructions);

// Brief display of the scene
var cardinalityPractice = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `<img src="Images/dots_practice.png" width="400">`,
  choices: "NO_KEYS",
  trial_duration: 2200, // shows for 2.2 seconds only
};
timeline.push(cardinalityPractice);

// Number response
var cardinalityResponse = {
  type: jsPsychSurveyHtmlForm,
  html: `<p><input type="number" name="estimate" min="0" required autofocus></p>`,
  data: { phase: 'practice', task: 'cardinality' },
};
timeline.push(cardinalityResponse);



const cardinalityImages = {
  3: [
    "./Images/card_3a.jpg",
    "./Images/card_3b.jpg",
    "./Images/card_3c.jpg"
  ],

  5: [
    "./Images/card_5a.jpg",
    "./Images/card_5b.jpg",
    "./Images/card_5c.jpg"
  ],

  8: [
    "./Images/card_8a.jpg",
    "./Images/card_8b.jpg",
    "./Images/card_8c.jpg"
  ]
};


const cardinalitySentences = {
  sab: "পরের ছবিটিতে আপনি ক'টা লাল বৃত্ত দেখতে পেয়েছেন?",
  pratyek: "পরের ছবিটিতে আপনি ক'টা লাল বৃত্ত দেখতে পেয়েছেন?"
};

const cardinalityTrials = [];

const cardinalitySetSizes = [3, 5, 8];
const cardinalityQuantifiers = ["sab", "pratyek"];

cardinalitySetSizes.forEach(function(setSize) {
  cardinalityQuantifiers.forEach(function(quantifier) {
    cardinalityImages[setSize].forEach(function(image, index) {

      const letter =
        String.fromCharCode(65 + index);

      cardinalityTrials.push({
        trial_id:
          "CARD_" + setSize + "_" + letter + "_" + quantifier,

        array_id:
          "CARD_" + setSize + "_" + letter,

        quantifier: quantifier,
        set_size: setSize,
        target_count: setSize,
        repetition: index + 1,
        sentence: cardinalitySentences[quantifier],
        image: image
      });
    });
  });
});

// Randomize the 18 trials
const randomizedCardinalityTrials =
  jsPsych.randomization.shuffle(cardinalityTrials);

const cardinalityTestInstructions = {
  type: jsPsychHtmlButtonResponse,

  stimulus: `
    <h2>Task 2: How many?</h2>

    <p>
      You will first read a sentence and then briefly see a picture.
    
      The picture will contain red circles and other shapes.
    
      Please count only the red circles.
    
      The picture will disappear. You will then type how many red circles you saw.
    </p>
<h2 class="instruction-bangla" lang="bn">অনুশীলন: পরের ছবিতে আপনি ক'টা লাল বৃত্ত দেখতে পেয়েছেন?</h2>   
 <p class="instruction-bangla" lang="bn"আপনার স্ক্রিনে খুব অল্প সময়ের জন্য একটি করে ছবি আসবে এবং তাতে অনেকগুলো রকমের আকার দেখতে পাবেন। তার মধ্যে কিছু লাল বৃত্ত থাকবে যা আপনাকে গুনতে হবে। তারপর আপনাকে জিজ্ঞেস করা হবে আপনি ক'টা লাল বৃত্ত দেখেছেন এবং সেটা আপনি লিখে দেবেন। </p>
  `,
    
 

  choices: ["Start"],

  data: {
    task: "cardinality",
    phase: "instructions"
  }
};

timeline.push(cardinalityTestInstructions);

function makeCardinalityTrial(trial) {
  return {
    timeline: [

      // 1. Sentence-reading screen
      {
        type: jsPsychHtmlButtonResponse,

        stimulus: `
          <div class="cardinality-container">
            <p class="cardinality-sentence">
              ${trial.sentence}
            </p>

            <p>
              Read the sentence carefully, then press Continue.
            </p>
          </div>
        `,

        choices: ["Continue"],

        data: {
          task: "cardinality",
          phase: "test",
          trial_part: "sentence",
          trial_id: trial.trial_id,
          array_id: trial.array_id,
          quantifier: trial.quantifier,
          set_size: trial.set_size,
          target_count: trial.target_count,
          repetition: trial.repetition,
          image: trial.image
        }
      },

      // 2. Brief picture display
      {
        type: jsPsychHtmlKeyboardResponse,

        stimulus: `
          <div class="cardinality-container">
  <div class="image-frame">
    <img
      src="${trial.image}"
      class="cardinality-image"
      alt="Red target circles and distractor shapes"
    >
  </div>
</div>
        `,

        choices: "NO_KEYS",
        trial_duration: 2200,

        data: {
          task: "cardinality",
          phase: "test",
          trial_part: "display",
          trial_id: trial.trial_id,
          array_id: trial.array_id,
          quantifier: trial.quantifier,
          set_size: trial.set_size,
          target_count: trial.target_count,
          repetition: trial.repetition,
          image: trial.image
        }
      },

      // 3. Number response
      {
        type: jsPsychSurveyHtmlForm,

        preamble: `
          <p class="cardinality-question">
            How many red circles did you see?
          </p>
        `,

        html: `
          <p>
            <input
              id="cardinality-estimate"
              name="estimate"
              type="number"
              min="0"
              max="50"
              step="1"
              required
              autofocus
            >
          </p>
        `,

        button_label: "Continue",

        data: {
          task: "cardinality",
          phase: "test",
          trial_part: "response",
          trial_id: trial.trial_id,
          array_id: trial.array_id,
          quantifier: trial.quantifier,
          set_size: trial.set_size,
          target_count: trial.target_count,
          repetition: trial.repetition,
          image: trial.image
        },

        on_finish: function(data) {
          let response = {};

          try {
            response = JSON.parse(data.responses || "{}");
          } catch (error) {
            console.error("Could not read cardinality response:", error);
          }

          const estimate = Number(response.estimate);

          data.estimate = estimate;
          data.absolute_error =
            Math.abs(estimate - trial.target_count);

          data.signed_error =
            estimate - trial.target_count;
        }
      }
    ]
  };
}

randomizedCardinalityTrials.forEach(function(trial) {
  timeline.push(makeCardinalityTrial(trial));
});

const comprehensionThankYouPage = {
  type: jsPsychHtmlButtonResponse,

  stimulus: `
    <h1>Thank you!</h1>

    <p>
      You have completed the tasks.
    
      You may now close this window.
    </p>
    <p class="instruction-bangla" lang="bn">
  আপনাকে অনেক অনেক ধন্যবাদ এই কাজটি করতে আমাকে সাহায্য করার জন্য।
  এখন আপনি এই উইন্ডোটি বন্ধ করতে পারেন।
</p>
  `,

  choices: ["Finish"],

  data: {
    task: "comprehension",
    phase: "thank_you"
  }
};

timeline.push(comprehensionThankYouPage);



jsPsych.run(timeline);