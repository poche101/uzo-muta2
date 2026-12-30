import n01 from "@/assets/summer-2025-s25-01.jpg";
import n02 from "@/assets/summer-2025-s25-02.jpg";
import n04 from "@/assets/summer-2025-s25-04.jpg";
import n05 from "@/assets/summer-2025-s25-05.jpg";
import n06 from "@/assets/summer-2025-s25-06.jpg";
import n07 from "@/assets/summer-2025-s25-07.jpg";
import n08 from "@/assets/summer-2025-s25-08.jpg";
import n09 from "@/assets/summer-2025-s25-09.jpg";
import n10 from "@/assets/summer-2025-s25-10.jpg";
import n11 from "@/assets/summer-2025-s25-11.jpg";
import n12 from "@/assets/summer-2025-s25-12.jpg";
import n13 from "@/assets/summer-2025-s25-13.jpg";
import n14 from "@/assets/summer-2025-s25-14.jpg";
import labPixel from "@/assets/lab-pixel-art.jpg";
import labPipette from "@/assets/lab-pipetting.jpg";
import labTrio from "@/assets/lab-coats-trio.jpg";
import labCylinder from "@/assets/lab-cylinder.jpg";
import labDoor from "@/assets/lab-coats-door.jpg";
import petri from "@/assets/lab-petri-dishes.jpg";
import balloonCar from "@/assets/eng-balloon-car.jpg";
import nucleic from "@/assets/bio-nucleic-lesson.jpg";
import dnaPoster from "@/assets/bio-dna-poster.jpg";
import dnaModel from "@/assets/bio-dna-model.jpg";
import certDna from "@/assets/cert-dna-detective.jpg";
import certStory from "@/assets/cert-stem-storyteller.jpg";
import eggs from "@/assets/session-eggs.jpg";
import bowl from "@/assets/session-bowl.jpg";
import f26a from "@/assets/fall-2026-1.jpg";
import f26b from "@/assets/fall-2026-2.jpg";
import f26c from "@/assets/fall-2026-3.jpg";
import f26d from "@/assets/fall-2026-4.jpg";
import f25a from "@/assets/fall-2025-4.jpg";
import f25b from "@/assets/fall-2025-5.jpg";
import as1 from "@/assets/fall-2025-as-1.jpg";
import as2 from "@/assets/fall-2025-as-2.jpg";
import as3 from "@/assets/fall-2025-as-3.jpg";
import as4 from "@/assets/fall-2025-as-4.jpg";
import as9 from "@/assets/fall-2025-as-9.jpg";

import { scribbleBotSlides } from "@/lib/site-data";

export type GalleryPhoto = { src: string; alt: string; caption: string };
export type GalleryCategory = {
  id: string;
  /** Show the photos as a slideshow instead of a grid. */
  slides?: boolean;
  title: string;
  intro: string;
  photos: GalleryPhoto[];
};

/*
 * Captions describe the concept a child was working on, not only the activity.
 * Review each caption and edit it if it does not match the session exactly.
 */
export const galleryCategories: GalleryCategory[] = [
  {
    id: "biomedical",
    title: "Biomedical Engineering",
    intro: "Children studied how the body moves and then engineered working models: hydraulic arms and artificial limbs.",
    photos: [
      { src: n11, alt: "Two learners building a hydraulic arm model with craft sticks and syringes", caption: "Exploring how liquid pressure creates movement by designing and building working hydraulic arm models." },
      { src: n14, alt: "An instructor helping learners fill syringes and tubing", caption: "Filling syringes with liquid: pressure pushed through tubing is what moves the arm." },
      { src: n09, alt: "Two learners building with craft sticks, small blocks and tubing", caption: "Connecting the structure to the tubing so the arm can lift and release." },
      { src: n12, alt: "Two learners building with craft sticks while an instructor watches", caption: "Testing joints and levers, then adjusting the design." },
      { src: n08, alt: "An instructor lifting a craft-stick model", caption: "Showing how the arm moves when the syringe is pressed." },
      { src: n10, alt: "A top-down view of craft sticks, a syringe and a knee joint model", caption: "Materials for the build, alongside a knee joint model for comparison." },
      { src: n13, alt: "Learners and an instructor building beneath a screen showing a build guide", caption: "Following a build guide the way engineers follow a design specification." },
      { src: n04, alt: "Two smiling learners beside the artificial leg model they built", caption: "An artificial leg model, designed and tested against the challenge." },
      { src: n07, alt: "Learners with test tubes, colored liquids and a knee joint model", caption: "Studying a knee joint model to understand how a leg bends." },
    ],
  },
  {
    id: "robotics",
    slides: true,
    title: "Robotics and Technology",
    intro: "Circuits, batteries and motors. Children built scribble bots, then tested them and compared how each design drew.",
    photos: scribbleBotSlides.map((x) => ({ src: x.src, alt: x.alt, caption: x.caption })),
  },
  {
    id: "chemistry",
    title: "Chemistry and Scientific Discovery",
    intro: "Laboratory tools, careful measurement and the biology of living things.",
    photos: [
      { src: labPixel, alt: "A smiley face made of colored liquid on a 96-well plate", caption: "Precise pipetting: placing tiny, measured drops of colored liquid into a well plate." },
      { src: labPipette, alt: "A girl in a lab coat using a pipette", caption: "Using a pipette to measure small volumes the way a laboratory scientist does." },
      { src: labCylinder, alt: "Two learners with a graduated cylinder", caption: "Reading a graduated cylinder to measure liquid volume accurately." },
      { src: labTrio, alt: "Three children in lab coats and goggles", caption: "Lab coats and goggles: learning laboratory safety before any experiment begins." },
      { src: petri, alt: "Labelled petri dishes", caption: "Labelling petri dishes so each sample can be tracked and compared." },
      { src: nucleic, alt: "An instructor in front of a nucleic acid whiteboard lesson", caption: "Learning how DNA stores the instructions of a living thing." },
      { src: dnaModel, alt: "A girl holding a bead model of DNA", caption: "Building a model of DNA to see its structure." },
      { src: dnaPoster, alt: "A girl in front of a DNA poster", caption: "Presenting a DNA poster and explaining what it shows." },
      { src: eggs, alt: "Cups of water holding eggs", caption: "Testing how an egg behaves in different liquids." },
    ],
  },
  {
    id: "engineering",
    title: "Engineering and Design",
    intro: "Define the problem, build a prototype, test it and improve it.",
    photos: [
      { src: balloonCar, alt: "A balloon-powered car", caption: "A balloon-powered car: escaping air pushes the car forward, showing how force creates motion." },
      { src: n05, alt: "Learners gathered around a table with an instructor", caption: "Hearing the design challenge and its constraints before building." },
      { src: n06, alt: "Learners at a table with notebooks and markers", caption: "Recording design ideas before choosing materials." },
      { src: n01, alt: "An instructor holding up a sample while learners look", caption: "Inspecting a sample to decide what the design needs." },
    ],
  },
  {
    id: "summer",
    title: "Summer Camp Experiences",
    intro: "Multi-day missions that end with a finished project and an explanation.",
    photos: [
      { src: labDoor, alt: "Five children in lab coats and goggles at a laboratory door", caption: "Starting a camp day in the laboratory." },
      { src: n02, alt: "An instructor writing a math problem on a whiteboard while two learners watch", caption: "Using mathematics to check a design, not only to calculate." },
      { src: certDna, alt: "A DNA Detective certificate", caption: "A DNA Detective certificate, earned after learning how DNA identifies living things." },
      { src: certStory, alt: "A STEM Storyteller certificate", caption: "A STEM Storyteller certificate, earned by explaining a project to others." },
    ],
  },
  {
    id: "after-school",
    title: "After-School Programs",
    intro: "Weekly sessions that build one idea at a time.",
    photos: [
      { src: f26b, alt: "Children around a table with cups of water and wooden sticks", caption: "Comparing results with cups of water and wooden sticks, then explaining what changed." },
      { src: f26a, alt: "Two learners at a table of water cups", caption: "Setting up a fair test: the same cups and the same materials for every group." },
      { src: f26c, alt: "Children testing wooden sticks in cups of water", caption: "Testing a prediction and recording what happened." },
      { src: f26d, alt: "Two boys comparing cups of water", caption: "Comparing two results to decide which prediction held up." },
      { src: bowl, alt: "An instructor pouring water while two children watch", caption: "Watching a careful pour to see how liquids behave." },
      { src: f25a, alt: "An instructor welcoming learners at the start of a session", caption: "Starting each session with a question to investigate." },
      { src: f25b, alt: "Learners listening at the start of an after-school session", caption: "Listening to the challenge before the investigation begins." },
      { src: as3, alt: "A learner holding a balloon with her hair lifting toward it", caption: "Static electricity: a charged balloon attracts hair." },
      { src: as2, alt: "Learners in lab coats building with balloons and paper", caption: "Building with balloons and paper to test how charge affects light objects." },
      { src: as1, alt: "Learners in lab coats moving around the room with balloons", caption: "Moving around the room to compare how balloons behave." },
      { src: as4, alt: "Learners in paper-strip headbands writing on question sheets", caption: "Writing up observations and answering questions about what they noticed." },
      { src: as9, alt: "A learner holding up a drawing made with brown liquid", caption: "Making a drawing with liquid to see how it spreads across paper." },
    ],
  },
];
