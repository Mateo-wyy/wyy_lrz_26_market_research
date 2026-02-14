/************************************************************************************************* 
 * The Impact Of Experiential Consumption And Material Consumption On Consumer Satisfaction *
 *************************************************************************************************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2023.2.3.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'The Impact of Experiential Consumption and Material Consumption on Consumer Satisfaction';  // from the Builder filename that created this script
let expInfo = {
    'number': '',
    'participant': '',
    'age': '',
    'gender': '',
};

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); }, flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(introductionRoutineBegin());
flowScheduler.add(introductionRoutineEachFrame());
flowScheduler.add(introductionRoutineEnd());
const goods_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(goods_loopLoopBegin(goods_loopLoopScheduler));
flowScheduler.add(goods_loopLoopScheduler);
flowScheduler.add(goods_loopLoopEnd);


const bloc_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(bloc_loopLoopBegin(bloc_loopLoopScheduler));
flowScheduler.add(bloc_loopLoopScheduler);
flowScheduler.add(bloc_loopLoopEnd);









const difficulty_blocLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(difficulty_blocLoopBegin(difficulty_blocLoopScheduler));
flowScheduler.add(difficulty_blocLoopScheduler);
flowScheduler.add(difficulty_blocLoopEnd);


flowScheduler.add(thanksRoutineBegin());
flowScheduler.add(thanksRoutineEachFrame());
flowScheduler.add(thanksRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, '', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'condition/goods_conditions.xlsx', 'path': 'condition/goods_conditions.xlsx'},
    {'name': 'condition/bloc_conditions.xlsx', 'path': 'condition/bloc_conditions.xlsx'},
    {'name': 'condition/rating_conditions.xlsx', 'path': 'condition/rating_conditions.xlsx'},
    {'name': 'condition/change_condition.xlsx', 'path': 'condition/change_condition.xlsx'},
    {'name': 'condition/difficulty_conditions.xlsx', 'path': 'condition/difficulty_conditions.xlsx'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2023.2.3';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var introductionClock;
var text;
var key_resp;
var trialClock;
var goods_stim;
var goods_resp;
var recallClock;
var recall_text;
var recall_key;
var rating_trialClock;
var question_text;
var rating_resp;
var changeClock;
var change_text;
var change_key;
var change_rating_trialClock;
var change_rating_text;
var key_resp_2;
var difficultyClock;
var difficulty_text;
var key_resp_3;
var thanksClock;
var thanks_text;
var out_key;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "introduction"
  introductionClock = new util.Clock();
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: '欢迎参加实验！\n\n首先您将看到五种商品\n请判断他们更偏向实物消费还是体验消费。\n按←表示实物消费\n按→表示体验消费\n然后将请您现象一些情形并进行评分\n在实验中若有未完全显示的文字可拖拽进行查看\n\n按空格开始实验',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "trial"
  trialClock = new util.Clock();
  goods_stim = new visual.TextStim({
    win: psychoJS.window,
    name: 'goods_stim',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  goods_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "recall"
  recallClock = new util.Clock();
  recall_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'recall_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  recall_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "rating_trial"
  rating_trialClock = new util.Clock();
  question_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'question_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  rating_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "change"
  changeClock = new util.Clock();
  change_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'change_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  change_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "change_rating_trial"
  change_rating_trialClock = new util.Clock();
  change_rating_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'change_rating_text',
    text: '现在，您对商品的满意度？ (1=非常不满意, 7=非常满意)',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "difficulty"
  difficultyClock = new util.Clock();
  difficulty_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'difficulty_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "thanks"
  thanksClock = new util.Clock();
  thanks_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'thanks_text',
    text: '实验结束\n感谢您的参与\n按空格键退出',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  out_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var _key_resp_allKeys;
var introductionComponents;
function introductionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'introduction' ---
    t = 0;
    introductionClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('introduction.started', globalClock.getTime());
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    // keep track of which components have finished
    introductionComponents = [];
    introductionComponents.push(text);
    introductionComponents.push(key_resp);
    
    for (const thisComponent of introductionComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function introductionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'introduction' ---
    // get current time
    t = introductionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text* updates
    if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text.tStart = t;  // (not accounting for frame time here)
      text.frameNStart = frameN;  // exact frame index
      
      text.setAutoDraw(true);
    }
    
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of introductionComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function introductionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'introduction' ---
    for (const thisComponent of introductionComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('introduction.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "introduction" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var goods_loop;
function goods_loopLoopBegin(goods_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    goods_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'condition/goods_conditions.xlsx',
      seed: undefined, name: 'goods_loop'
    });
    psychoJS.experiment.addLoop(goods_loop); // add the loop to the experiment
    currentLoop = goods_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisGoods_loop of goods_loop) {
      snapshot = goods_loop.getSnapshot();
      goods_loopLoopScheduler.add(importConditions(snapshot));
      goods_loopLoopScheduler.add(trialRoutineBegin(snapshot));
      goods_loopLoopScheduler.add(trialRoutineEachFrame());
      goods_loopLoopScheduler.add(trialRoutineEnd(snapshot));
      goods_loopLoopScheduler.add(goods_loopLoopEndIteration(goods_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function goods_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(goods_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function goods_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var bloc_loop;
function bloc_loopLoopBegin(bloc_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    bloc_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'condition/bloc_conditions.xlsx',
      seed: undefined, name: 'bloc_loop'
    });
    psychoJS.experiment.addLoop(bloc_loop); // add the loop to the experiment
    currentLoop = bloc_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisBloc_loop of bloc_loop) {
      snapshot = bloc_loop.getSnapshot();
      bloc_loopLoopScheduler.add(importConditions(snapshot));
      bloc_loopLoopScheduler.add(recallRoutineBegin(snapshot));
      bloc_loopLoopScheduler.add(recallRoutineEachFrame());
      bloc_loopLoopScheduler.add(recallRoutineEnd(snapshot));
      const tating_loopLoopScheduler = new Scheduler(psychoJS);
      bloc_loopLoopScheduler.add(tating_loopLoopBegin(tating_loopLoopScheduler, snapshot));
      bloc_loopLoopScheduler.add(tating_loopLoopScheduler);
      bloc_loopLoopScheduler.add(tating_loopLoopEnd);
      const change_oopLoopScheduler = new Scheduler(psychoJS);
      bloc_loopLoopScheduler.add(change_oopLoopBegin(change_oopLoopScheduler, snapshot));
      bloc_loopLoopScheduler.add(change_oopLoopScheduler);
      bloc_loopLoopScheduler.add(change_oopLoopEnd);
      bloc_loopLoopScheduler.add(bloc_loopLoopEndIteration(bloc_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


var tating_loop;
function tating_loopLoopBegin(tating_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    tating_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'condition/rating_conditions.xlsx',
      seed: undefined, name: 'tating_loop'
    });
    psychoJS.experiment.addLoop(tating_loop); // add the loop to the experiment
    currentLoop = tating_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTating_loop of tating_loop) {
      snapshot = tating_loop.getSnapshot();
      tating_loopLoopScheduler.add(importConditions(snapshot));
      tating_loopLoopScheduler.add(rating_trialRoutineBegin(snapshot));
      tating_loopLoopScheduler.add(rating_trialRoutineEachFrame());
      tating_loopLoopScheduler.add(rating_trialRoutineEnd(snapshot));
      tating_loopLoopScheduler.add(tating_loopLoopEndIteration(tating_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function tating_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(tating_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function tating_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var change_oop;
function change_oopLoopBegin(change_oopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    change_oop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'condition/change_condition.xlsx',
      seed: undefined, name: 'change_oop'
    });
    psychoJS.experiment.addLoop(change_oop); // add the loop to the experiment
    currentLoop = change_oop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisChange_oop of change_oop) {
      snapshot = change_oop.getSnapshot();
      change_oopLoopScheduler.add(importConditions(snapshot));
      change_oopLoopScheduler.add(changeRoutineBegin(snapshot));
      change_oopLoopScheduler.add(changeRoutineEachFrame());
      change_oopLoopScheduler.add(changeRoutineEnd(snapshot));
      change_oopLoopScheduler.add(change_rating_trialRoutineBegin(snapshot));
      change_oopLoopScheduler.add(change_rating_trialRoutineEachFrame());
      change_oopLoopScheduler.add(change_rating_trialRoutineEnd(snapshot));
      change_oopLoopScheduler.add(change_oopLoopEndIteration(change_oopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function change_oopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(change_oop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function change_oopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


async function bloc_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(bloc_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function bloc_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var difficulty_bloc;
function difficulty_blocLoopBegin(difficulty_blocLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    difficulty_bloc = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'condition/difficulty_conditions.xlsx',
      seed: undefined, name: 'difficulty_bloc'
    });
    psychoJS.experiment.addLoop(difficulty_bloc); // add the loop to the experiment
    currentLoop = difficulty_bloc;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisDifficulty_bloc of difficulty_bloc) {
      snapshot = difficulty_bloc.getSnapshot();
      difficulty_blocLoopScheduler.add(importConditions(snapshot));
      difficulty_blocLoopScheduler.add(difficultyRoutineBegin(snapshot));
      difficulty_blocLoopScheduler.add(difficultyRoutineEachFrame());
      difficulty_blocLoopScheduler.add(difficultyRoutineEnd(snapshot));
      difficulty_blocLoopScheduler.add(difficulty_blocLoopEndIteration(difficulty_blocLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function difficulty_blocLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(difficulty_bloc);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function difficulty_blocLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var _goods_resp_allKeys;
var trialComponents;
function trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trial' ---
    t = 0;
    trialClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('trial.started', globalClock.getTime());
    goods_stim.setText(商品);
    goods_resp.keys = undefined;
    goods_resp.rt = undefined;
    _goods_resp_allKeys = [];
    // keep track of which components have finished
    trialComponents = [];
    trialComponents.push(goods_stim);
    trialComponents.push(goods_resp);
    
    for (const thisComponent of trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trial' ---
    // get current time
    t = trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *goods_stim* updates
    if (t >= 0.0 && goods_stim.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      goods_stim.tStart = t;  // (not accounting for frame time here)
      goods_stim.frameNStart = frameN;  // exact frame index
      
      goods_stim.setAutoDraw(true);
    }
    
    
    // *goods_resp* updates
    if (t >= 0.0 && goods_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      goods_resp.tStart = t;  // (not accounting for frame time here)
      goods_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { goods_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { goods_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { goods_resp.clearEvents(); });
    }
    
    if (goods_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = goods_resp.getKeys({keyList: ['right', 'left'], waitRelease: false});
      _goods_resp_allKeys = _goods_resp_allKeys.concat(theseKeys);
      if (_goods_resp_allKeys.length > 0) {
        goods_resp.keys = _goods_resp_allKeys[_goods_resp_allKeys.length - 1].name;  // just the last key pressed
        goods_resp.rt = _goods_resp_allKeys[_goods_resp_allKeys.length - 1].rt;
        goods_resp.duration = _goods_resp_allKeys[_goods_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trial' ---
    for (const thisComponent of trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('trial.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(goods_resp.corr, level);
    }
    psychoJS.experiment.addData('goods_resp.keys', goods_resp.keys);
    if (typeof goods_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('goods_resp.rt', goods_resp.rt);
        psychoJS.experiment.addData('goods_resp.duration', goods_resp.duration);
        routineTimer.reset();
        }
    
    goods_resp.stop();
    // the Routine "trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _recall_key_allKeys;
var recallComponents;
function recallRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'recall' ---
    t = 0;
    recallClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('recall.started', globalClock.getTime());
    recall_text.setText(回忆指导语);
    recall_key.keys = undefined;
    recall_key.rt = undefined;
    _recall_key_allKeys = [];
    // keep track of which components have finished
    recallComponents = [];
    recallComponents.push(recall_text);
    recallComponents.push(recall_key);
    
    for (const thisComponent of recallComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function recallRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'recall' ---
    // get current time
    t = recallClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *recall_text* updates
    if (t >= 0.0 && recall_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      recall_text.tStart = t;  // (not accounting for frame time here)
      recall_text.frameNStart = frameN;  // exact frame index
      
      recall_text.setAutoDraw(true);
    }
    
    
    // *recall_key* updates
    if (t >= 0.0 && recall_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      recall_key.tStart = t;  // (not accounting for frame time here)
      recall_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { recall_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { recall_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { recall_key.clearEvents(); });
    }
    
    if (recall_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = recall_key.getKeys({keyList: ['space'], waitRelease: false});
      _recall_key_allKeys = _recall_key_allKeys.concat(theseKeys);
      if (_recall_key_allKeys.length > 0) {
        recall_key.keys = _recall_key_allKeys[_recall_key_allKeys.length - 1].name;  // just the last key pressed
        recall_key.rt = _recall_key_allKeys[_recall_key_allKeys.length - 1].rt;
        recall_key.duration = _recall_key_allKeys[_recall_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of recallComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function recallRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'recall' ---
    for (const thisComponent of recallComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('recall.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(recall_key.corr, level);
    }
    psychoJS.experiment.addData('recall_key.keys', recall_key.keys);
    if (typeof recall_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('recall_key.rt', recall_key.rt);
        psychoJS.experiment.addData('recall_key.duration', recall_key.duration);
        routineTimer.reset();
        }
    
    recall_key.stop();
    // the Routine "recall" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _rating_resp_allKeys;
var rating_trialComponents;
function rating_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'rating_trial' ---
    t = 0;
    rating_trialClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('rating_trial.started', globalClock.getTime());
    question_text.setText(问题文本);
    rating_resp.keys = undefined;
    rating_resp.rt = undefined;
    _rating_resp_allKeys = [];
    // keep track of which components have finished
    rating_trialComponents = [];
    rating_trialComponents.push(question_text);
    rating_trialComponents.push(rating_resp);
    
    for (const thisComponent of rating_trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function rating_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'rating_trial' ---
    // get current time
    t = rating_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *question_text* updates
    if (t >= 0.0 && question_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      question_text.tStart = t;  // (not accounting for frame time here)
      question_text.frameNStart = frameN;  // exact frame index
      
      question_text.setAutoDraw(true);
    }
    
    
    // *rating_resp* updates
    if (t >= 0.0 && rating_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rating_resp.tStart = t;  // (not accounting for frame time here)
      rating_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { rating_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { rating_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { rating_resp.clearEvents(); });
    }
    
    if (rating_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = rating_resp.getKeys({keyList: ['1', '2', '3', '4', '5', '6', '7'], waitRelease: false});
      _rating_resp_allKeys = _rating_resp_allKeys.concat(theseKeys);
      if (_rating_resp_allKeys.length > 0) {
        rating_resp.keys = _rating_resp_allKeys[_rating_resp_allKeys.length - 1].name;  // just the last key pressed
        rating_resp.rt = _rating_resp_allKeys[_rating_resp_allKeys.length - 1].rt;
        rating_resp.duration = _rating_resp_allKeys[_rating_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of rating_trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function rating_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'rating_trial' ---
    for (const thisComponent of rating_trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('rating_trial.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(rating_resp.corr, level);
    }
    psychoJS.experiment.addData('rating_resp.keys', rating_resp.keys);
    if (typeof rating_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('rating_resp.rt', rating_resp.rt);
        psychoJS.experiment.addData('rating_resp.duration', rating_resp.duration);
        routineTimer.reset();
        }
    
    rating_resp.stop();
    // the Routine "rating_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _change_key_allKeys;
var changeComponents;
function changeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'change' ---
    t = 0;
    changeClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('change.started', globalClock.getTime());
    change_text.setText(变化文本);
    change_key.keys = undefined;
    change_key.rt = undefined;
    _change_key_allKeys = [];
    // keep track of which components have finished
    changeComponents = [];
    changeComponents.push(change_text);
    changeComponents.push(change_key);
    
    for (const thisComponent of changeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function changeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'change' ---
    // get current time
    t = changeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *change_text* updates
    if (t >= 0.0 && change_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      change_text.tStart = t;  // (not accounting for frame time here)
      change_text.frameNStart = frameN;  // exact frame index
      
      change_text.setAutoDraw(true);
    }
    
    
    // *change_key* updates
    if (t >= 0.0 && change_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      change_key.tStart = t;  // (not accounting for frame time here)
      change_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { change_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { change_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { change_key.clearEvents(); });
    }
    
    if (change_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = change_key.getKeys({keyList: ['space'], waitRelease: false});
      _change_key_allKeys = _change_key_allKeys.concat(theseKeys);
      if (_change_key_allKeys.length > 0) {
        change_key.keys = _change_key_allKeys[_change_key_allKeys.length - 1].name;  // just the last key pressed
        change_key.rt = _change_key_allKeys[_change_key_allKeys.length - 1].rt;
        change_key.duration = _change_key_allKeys[_change_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of changeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function changeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'change' ---
    for (const thisComponent of changeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('change.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(change_key.corr, level);
    }
    psychoJS.experiment.addData('change_key.keys', change_key.keys);
    if (typeof change_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('change_key.rt', change_key.rt);
        psychoJS.experiment.addData('change_key.duration', change_key.duration);
        routineTimer.reset();
        }
    
    change_key.stop();
    // the Routine "change" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_2_allKeys;
var change_rating_trialComponents;
function change_rating_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'change_rating_trial' ---
    t = 0;
    change_rating_trialClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('change_rating_trial.started', globalClock.getTime());
    key_resp_2.keys = undefined;
    key_resp_2.rt = undefined;
    _key_resp_2_allKeys = [];
    // keep track of which components have finished
    change_rating_trialComponents = [];
    change_rating_trialComponents.push(change_rating_text);
    change_rating_trialComponents.push(key_resp_2);
    
    for (const thisComponent of change_rating_trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function change_rating_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'change_rating_trial' ---
    // get current time
    t = change_rating_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *change_rating_text* updates
    if (t >= 0.0 && change_rating_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      change_rating_text.tStart = t;  // (not accounting for frame time here)
      change_rating_text.frameNStart = frameN;  // exact frame index
      
      change_rating_text.setAutoDraw(true);
    }
    
    
    // *key_resp_2* updates
    if (t >= 0.0 && key_resp_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_2.tStart = t;  // (not accounting for frame time here)
      key_resp_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_2.clearEvents(); });
    }
    
    if (key_resp_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_2.getKeys({keyList: ['1', '2', '3', '4', '5', '6', '7'], waitRelease: false});
      _key_resp_2_allKeys = _key_resp_2_allKeys.concat(theseKeys);
      if (_key_resp_2_allKeys.length > 0) {
        key_resp_2.keys = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].name;  // just the last key pressed
        key_resp_2.rt = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].rt;
        key_resp_2.duration = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of change_rating_trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function change_rating_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'change_rating_trial' ---
    for (const thisComponent of change_rating_trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('change_rating_trial.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_2.corr, level);
    }
    psychoJS.experiment.addData('key_resp_2.keys', key_resp_2.keys);
    if (typeof key_resp_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_2.rt', key_resp_2.rt);
        psychoJS.experiment.addData('key_resp_2.duration', key_resp_2.duration);
        routineTimer.reset();
        }
    
    key_resp_2.stop();
    // the Routine "change_rating_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_3_allKeys;
var difficultyComponents;
function difficultyRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'difficulty' ---
    t = 0;
    difficultyClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('difficulty.started', globalClock.getTime());
    difficulty_text.setText(难度问题);
    key_resp_3.keys = undefined;
    key_resp_3.rt = undefined;
    _key_resp_3_allKeys = [];
    // keep track of which components have finished
    difficultyComponents = [];
    difficultyComponents.push(difficulty_text);
    difficultyComponents.push(key_resp_3);
    
    for (const thisComponent of difficultyComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function difficultyRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'difficulty' ---
    // get current time
    t = difficultyClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *difficulty_text* updates
    if (t >= 0.0 && difficulty_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      difficulty_text.tStart = t;  // (not accounting for frame time here)
      difficulty_text.frameNStart = frameN;  // exact frame index
      
      difficulty_text.setAutoDraw(true);
    }
    
    
    // *key_resp_3* updates
    if (t >= 0.0 && key_resp_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_3.tStart = t;  // (not accounting for frame time here)
      key_resp_3.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_3.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.clearEvents(); });
    }
    
    if (key_resp_3.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_3.getKeys({keyList: ['1', '2', '3', '4', '5', '6', '7'], waitRelease: false});
      _key_resp_3_allKeys = _key_resp_3_allKeys.concat(theseKeys);
      if (_key_resp_3_allKeys.length > 0) {
        key_resp_3.keys = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].name;  // just the last key pressed
        key_resp_3.rt = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].rt;
        key_resp_3.duration = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of difficultyComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function difficultyRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'difficulty' ---
    for (const thisComponent of difficultyComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('difficulty.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_3.corr, level);
    }
    psychoJS.experiment.addData('key_resp_3.keys', key_resp_3.keys);
    if (typeof key_resp_3.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_3.rt', key_resp_3.rt);
        psychoJS.experiment.addData('key_resp_3.duration', key_resp_3.duration);
        routineTimer.reset();
        }
    
    key_resp_3.stop();
    // the Routine "difficulty" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _out_key_allKeys;
var thanksComponents;
function thanksRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'thanks' ---
    t = 0;
    thanksClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('thanks.started', globalClock.getTime());
    out_key.keys = undefined;
    out_key.rt = undefined;
    _out_key_allKeys = [];
    // keep track of which components have finished
    thanksComponents = [];
    thanksComponents.push(thanks_text);
    thanksComponents.push(out_key);
    
    for (const thisComponent of thanksComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function thanksRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'thanks' ---
    // get current time
    t = thanksClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *thanks_text* updates
    if (t >= 0.0 && thanks_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      thanks_text.tStart = t;  // (not accounting for frame time here)
      thanks_text.frameNStart = frameN;  // exact frame index
      
      thanks_text.setAutoDraw(true);
    }
    
    
    // *out_key* updates
    if (t >= 0.0 && out_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      out_key.tStart = t;  // (not accounting for frame time here)
      out_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { out_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { out_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { out_key.clearEvents(); });
    }
    
    if (out_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = out_key.getKeys({keyList: ['space'], waitRelease: false});
      _out_key_allKeys = _out_key_allKeys.concat(theseKeys);
      if (_out_key_allKeys.length > 0) {
        out_key.keys = _out_key_allKeys[_out_key_allKeys.length - 1].name;  // just the last key pressed
        out_key.rt = _out_key_allKeys[_out_key_allKeys.length - 1].rt;
        out_key.duration = _out_key_allKeys[_out_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of thanksComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function thanksRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'thanks' ---
    for (const thisComponent of thanksComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('thanks.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(out_key.corr, level);
    }
    psychoJS.experiment.addData('out_key.keys', out_key.keys);
    if (typeof out_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('out_key.rt', out_key.rt);
        psychoJS.experiment.addData('out_key.duration', out_key.duration);
        routineTimer.reset();
        }
    
    out_key.stop();
    // the Routine "thanks" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
