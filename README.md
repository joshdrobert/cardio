# Cardia Folio

- [CHA₂DS₂-VA](cha2ds2-va/index.html)
- [Duke treadmill score](duke-treadmill-score/index.html)
- [Aortic valve area](aortic-valve-area/index.html)
- [Left ventricular ejection fraction](left-ventricular-ejection-fraction/index.html)
- [Fridericia QTc](fridericia-qtc/index.html)
- [Cardiac output](cardiac-output/index.html)

# Cardiology

[Open the calculator site](https://joshdrobert.github.io/cardio/). All calculations use the inputs on this page. No account, remote model or server-side computation is required.

## Reproduce the examples

Open index.html, select a measure and choose Try example. Use Start blank before entering new values.

### [CHA₂DS₂-VA](https://joshdrobert.github.io/cardio/#cha2ds2-va)

Summarize thromboembolic risk factors in adults with atrial fibrillation.

Heart failure + hypertension + age points + diabetes + 2 × prior thromboembolism + vascular disease

Chronic heart failure (yes/no) = 0.0 · Hypertension (yes/no) = 1.0 · Age points, 0 below 65, 1 at 65–74, 2 at 75 or older (integer) = 2.0 · Diabetes mellitus (yes/no) = 1.0 · Prior stroke, TIA or arterial thromboembolism (yes/no) = 1.0 · Vascular disease (yes/no) = 0.0 → 6.0 points

Use the published definitions of heart failure and vascular disease. This version omits sex and does not determine treatment by itself.

[EASY OR NOT. European-Asian Six countries Yearly consensus On Recent guidelines: arterial hypertension, atrial fibrillation, chronic coronary syndromes, and peripheral artery diseases. Novel Or conventional Treatment options for these patients. Position Paper 2024.](https://pmc.ncbi.nlm.nih.gov/articles/PMC12221317/) · Table 3, updated definitions of CHA₂DS₂-VA components

### [Duke treadmill score](https://joshdrobert.github.io/cardio/#duke-treadmill-score)

Summarize exercise duration, ST deviation and angina during a Bruce treadmill test.

Minutes − 5 × ST deviation − 4 × angina index

Bruce exercise time (min) = 9.5 · Maximum absolute ST deviation (mm) = 1.0 · Angina, 0 absent, 1 nonlimiting, 2 exercise-limiting (integer) = 1.0 → 0.5 points

Use the standard Bruce protocol and an interpretable exercise ECG. Enter ST deviation as a positive magnitude or zero.

[Interpreting exercise treadmill tests needs scoring system.](https://pmc.ncbi.nlm.nih.gov/articles/PMC1123951/) · Duke treadmill score equation and angina coding

### [Aortic valve area](https://joshdrobert.github.io/cardio/#aortic-valve-area)

Estimate effective aortic valve area from Doppler measurements using the continuity equation.

0.785 × outflow diameter² × outflow VTI / valve VTI

LV outflow tract diameter (cm) = 2.0 · LV outflow tract velocity time integral (cm) = 20.0 · Aortic valve velocity time integral (cm) = 80.0 → 0.785 cm²

Assumes a circular outflow tract. Diameter errors are amplified because the equation squares the measurement.

[Comprehensive assessment of the aortic valve in critically ill patients for the non-cardiologist. Part I: Aortic stenosis of the native valve.](https://pmc.ncbi.nlm.nih.gov/articles/PMC10158440/) · Native aortic stenosis review, continuity equation for valve area

### [Left ventricular ejection fraction](https://joshdrobert.github.io/cardio/#left-ventricular-ejection-fraction)

Calculate the percentage of left ventricular end-diastolic volume ejected per beat.

100 × (end-diastolic − end-systolic volume) / end-diastolic volume

End-diastolic volume (mL) = 125.0 · End-systolic volume (mL) = 50.0 → 60.0 %

Use matched ventricular volumes. End-systolic volume must not exceed end-diastolic volume.

[Biomechanics of Cardiac Function.](https://pmc.ncbi.nlm.nih.gov/articles/PMC4668273/) · Stroke Volume and Ejection Fraction, equations 1 and 2

## Scope of verification

Example arithmetic and browser behavior are software checks. Clinical performance, usability with practicing physicians and effects on patient outcomes have not been established for this implementation.
