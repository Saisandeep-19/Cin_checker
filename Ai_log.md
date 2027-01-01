# AI Usage Log

## 1. AI Tools Used

- Claude: Used for planning, understanding requirements, System Architecture.
  Chat-link : https://claude.ai/share/a19fe136-d4f0-4ac4-8eeb-858fd7163df0
    
- ChatGpt: Used for implementation guidance, debugging, and code review.
  Chat-link 1: https://chatgpt.com/share/6b37beae-3384-83ec-8dd5-0db6c4e526ee
  Chat-link 2: https://chatgpt.com/share/6b37bee1-f1e0-83ec-969e-2dbe1f71319e

## 2. How AI Was Used

- Planning the project architecture and development stages.
- Understanding CIN and LLPIN validation rules.
- Implementing and reviewing TypeScript validation logic.
- Improving the React user interface and accessibility.
- Writing and reviewing unit tests.
- Debugging errors and improving responsiveness.

## 3. Important Prompts

### Project Planning
"The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

* Valid or not (and if not, exactly what is wrong)
* Company or LLP
* Listed or unlisted
* State
* Year of incorporation
* Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

* How clear and pleasant it is to use, the first time, with no instructions
* Layout, typography, spacing and colour
* How it looks and works on a phone as well as on a laptop
* What it shows when the input is empty, wrong, or very long


Analyse the assignment description provided above and give me a complete development plan before writing any code.
Also Include these below:

1. Recommend me the tech stack and why it is used.
2. System architecture and its components and how they function.
3. Complete project folder and file structure.
4. All essential features and functionality.
5. Development stages from initial setup to deployment.
6. Validation strategy, edge cases and potential challenges.
7. GitHub repository and free hosting/deployment plan.
8. Estimated time for each stage.
9. How to maximise the assessment score.
10. It is not a large scale project so, don't recommend further improvements.
11. Ask me any questions if there are any doubts regarding the project, don't hallucinate and don't assume anything if you don't understand it.

Keep the plan practical and technically focused on delivering a professional and production quality application with in the deadline(5 hours). Avoid unnecessary complexity and don't start coding yet."

### Implementation
"Read and thoroughly understand the attached project document, including its features, requirements, tech stack. Use it as the reference for all the tasks to develop the project. Help me develop the project step by step, generate clean and working code and avoid unnecessary changes."

### Debugging and Testing

- For most of the debugging and testing i have done it manually, i have created some temporary
  random test files to test the application. It is done by using the commands in the powershell,
  which are given below.

PS E:\cin-checker> 1..50 | ForEach-Object { "U74999MH2020PTC{0:D6}" -f $_ } | Set-Content test-50.txt
PS E:\cin-checker> 1..150 | ForEach-Object { "U74999MH2020PTC{0:D6}" -f $_ } | Set-Content test-150.txt
PS E:\cin-checker> 1..250 | ForEach-Object { "U74999MH2020PTC{0:D6}" -f $_ } | Set-Content test-250.txt

- These commands where recommended by Chatgpt after facing some issues during the testing.
  Later for Final testing after complete deployment of the project, i have used a prompt to 
  give more real world examples to test the project.

i have already pushed the latest code to github and tested the project with various inputs.
i am having short of examples, so give me the real world examples to test the working of the project.



## 4. AI-Generated Mistakes and Corrections

Issue - For testing the application at the beginning, i asked gpt to give some random examples to 
        test the working of the application at it's initial stage, so gpt gave me the examples in 
        categories like valid and invalid, but some of them were giving the opposite answers.
        It also contains some mistakes during the code generation.
    
Correction - i have observed these issues while testing and reviewing the code and corrected the
            gpt regarding this issue. The mistakes in the code are corrected during the inspection 
            of the code in my vs code.

## 5. Verification

- Ran the unit tests using `npm run test`.
- Checked the production build using `npm run build`.
- Manually tested valid and invalid CINs and LLPINs.
- Checked filters, result breakdowns, and CSV export.
- Tested responsive layouts and keyboard accessibility.

## 6. My Contributions

- Reviewed and understood the generated code.
- Made decisions about project structure and functionality.
- Tested the application with different inputs.
- Identified issues and verified corrections.
- Confirmed that the application builds and runs correctly.