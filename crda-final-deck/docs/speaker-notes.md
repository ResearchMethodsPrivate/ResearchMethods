# Speaker notes — final presentation (draft)

Say these in your own words. Brackets are not spoken.

Modelled length: **12:07** (the brief is 12–15 minutes; time a real run with a stopwatch).

Words per person: Anik 415 · Alvi 405 · Samim 399 · Atul 358

## 1. Opening — Anik (about 20s)

Hello, we are the Fantastic Four: Anik, Alvi, Samim and Atul.

We took a recent research paper, ran its code ourselves, and asked how much of it holds up.

## 2. Research question — Anik (about 40s)

Often there are only a few hundred examples to learn from.

The paper’s method, CRDA, makes extra training examples. The authors report that the error falls by about twenty-three percent for a neural network, and six percent for XGBoost.

That is a strong claim, and we can test it, because the authors published their code and the result of every run. Checking matters, because other people build on published results.

So our question is: do the authors’ results hold up when we re-run their code, and where do they not?

## 3. Background and method — Anik (about 60s)

Making extra training data is called data augmentation. There are three broad ideas.

The first mixes real rows together. The second trains another model to invent new rows. The third is CRDA, which reuses the error the model already made.

In the paper’s own tests, the methods that invent rows often made things worse. CRDA was more reliable. That is why it is worth checking.

As a reminder, CRDA trains a model and keeps each row’s error, the true answer minus the guess. It changes a few inputs that seem unrelated to that error, adds the same error to the new guess, and keeps the new rows only if a test says they help.

It rests on one assumption: the error does not depend on the inputs we change.

## 4. Hypotheses — Alvi (about 70s)

Before running anything new, we wrote down what we expected.

One: CRDA has lower error than one plain model. Two: our result is within five points of the paper’s. Three comes in two parts: averaging ten plain models helps by itself, and CRDA still beats that average.

To decide whether a difference is real, we use a standard test that compares the two errors split by split, over fifteen splits. A p-value under 0.05 counts.

A p-value under 0.05 means a difference this one-sided would be unusual if there were no real effect. Because we run many such tests, some could pass by luck, so we also apply a correction called Holm, which makes the bar stricter.

We had already seen four results when we wrote this, so we leave those out. These hypotheses were set in advance for the thirty new results only.

## 5. Study design — Alvi (about 75s)

The paper’s main table has ninety results: nine datasets, five sizes, two models. This picture shows what we ran.

We ran all five sizes of two datasets, and the smallest size of the other seven. That covers every dataset while fitting on our laptops.

We used the authors’ code without changing it, their settings, and the same fifteen random splits, so we can compare split by split.

A split decides which rows train the model and which rows test it. One split can be lucky, so fifteen give a fairer picture. The two models are quite different: a small neural network, and XGBoost, which combines many decision trees.

We shared the work across four laptops, two Windows and two Mac, and kept each dataset’s new runs on one laptop. That is a limit we return to.

## 6. Results — Alvi (about 80s)

[All 30 new results are in.]

Each point here is one result. Across is the paper’s change in error, up is ours. A point on the dashed line matches exactly. The green band is five points either side.

29 of 30 results fall within the band. So on the whole, the paper’s numbers reproduce.

The size of the gain varies a lot between datasets. Towards the bottom left, CRDA cuts the error by around forty percent. Near the top right, for example on Wine Quality, it barely changes anything, in the paper and in our runs.

And in 27 of 30, CRDA clearly beats one plain model. We ran many tests, so some could pass by luck. After correcting for that, 22 still pass. Anik will show a gap we traced.

## 7. A gap we traced — Anik (about 70s)

One result bothered me, so I looked into it.

This is Energy Efficiency, 765 rows, the neural network, on my Mac. When I ran that size on its own, CRDA changed the error by minus thirty-two point two percent. The paper’s saved result is minus twenty-eight point three.

The authors run five sizes together, from 153 to 765 rows. So I ran their whole list in one go. Then I got minus twenty-eight point three, the same as the paper. CRDA’s errors were equal to theirs on all fifteen seeds, at every size.

The plain error was the same both ways. Only the CRDA error changed.

So the same Mac gives the paper’s numbers when I run the full list.

This is one run, on one Mac, for the neural network only. We did not test XGBoost or the Windows laptops. We do not know why it happens. And it is not one of our thirty new results.

Samim will show where the picture is less simple.

## 8. Where it differs — Samim (about 70s)

Thanks. How close we got depends on the computer.

On the Macs, 11 of 14 results give exactly the authors’ numbers, on every split. On Windows, 0 of 16 do.

So an exact match on a Mac mostly shows that the code repeats on similar hardware. It is weaker proof than an independent match.

The Windows results are the more independent check, and they are mostly close. The clearest miss is on the smallest Energy Efficiency size with XGBoost, where our gain is about three percent and the paper reports thirteen.

On Windows, even plain XGBoost, without CRDA, differs from the authors: it is exact in 0 of 8 results. We do not know why.

## 9. Our extension — Samim (about 85s)

Next, our own test. In the code, the CRDA score is the average of ten models, but the plain score comes from just one. Averaging helps by itself, so that is not a fair race. We gave the plain model ten as well.

Think of guessing the number of sweets in a jar. The average of ten people is usually closer than one person. So part of any ten-model score can come simply from averaging, with no new data at all.

Averaging alone clearly helps in 24 of 30 results.

In these charts, a mark to the left means CRDA is better than the ten plain models. A filled mark means the difference is clear.

For the neural network, CRDA still clearly wins in 11 of 15. For XGBoost, it clearly wins in 0 of 15.

So for XGBoost, we found no clear gain that belongs to CRDA itself.

## 10. Weaknesses — Samim (about 80s)

We found four weaknesses. First, the unequal comparison you just saw.

Second, a setting that gives new rows less weight is carefully tuned, then not used by the models that produce the score. We have not tested the effect.

Third, the safety check mixes real and new rows, so a copy can be tested while its original is used for training. That likely favours CRDA.

That matters because the check is meant to protect users from cases where the new rows do harm. If it is too generous, harmful rows could get through.

Fourth, the paper names an Intel server, yet our Macs often reproduce the saved numbers exactly. The files may come from a Mac. We cannot prove it.

To be fair, the paper says openly that its main table ignores the safety check.

## 11. Ethics — Atul (about 70s)

Thanks, Samim. We recruited no people, so we needed no consent forms. But one dataset comes from people with Parkinson’s disease, so we use the public file and do not copy it into our repository.

The authors’ code has an open licence. Computing costs energy: the authors report about eight kilowatt hours on their server. Our main runs took the laptop hours shown here; we did not measure energy.

The datasets come from public collections. We checked each licence: five are CC BY 4.0, one allows free distribution, and three state no clear licence. We point readers to the authors’ copy instead of passing the data on ourselves.

Finally, honest reporting. We wrote our hypotheses first and show every result. CRDA can also make error worse, which matters if it is used for important decisions.

## 12. Conclusion — Atul (about 70s)

To conclude: the numbers mostly reproduce, with 29 of 30 within five points. But not all of the gain belongs to CRDA. In a fair test it clearly wins in 11 of 15 neural network results and 0 of 15 XGBoost results.

Our advice to a reader is simple. If you can train ten models, compare CRDA with ten plain models first. It may be CRDA that you need for a neural network, but for XGBoost we would not assume it.

Our limits: thirty-four of ninety results, mostly small sizes, and each dataset on only one kind of laptop.

Next we would pass the tuned weight into the scoring models, compare with one retrained model, run everything on one system, and explain the Windows difference.

## 13. Who did what — Atul (about 45s)

Each of us ran experiments on our own laptop and pushed the results to a shared repository, where they were checked against the raw files.

Anik repeated our first results on a Mac, ran three datasets, and checked the full size list. I kept the comparison table and the problem log, and ran four datasets. Alvi ran Energy Efficiency and maintained the run scripts. Samim ran Concrete Strength and the safety check test.

This slide shows each person’s part. Our statements give the details, including how we used AI tools.

Thank you. We are happy to take questions.

## 14. References — Atul (about 5s)

[Leave up during questions]
