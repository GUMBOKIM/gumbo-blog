---
title: "My First Hackathon Ever: YAPPKATHON 2026"
description: At my first hackathon, YAPPKATHON by YAPP × goorm, how four strangers built a shift-cover service in seven hours and won second place
category: dev
date: 2026-12-22
---

On Saturday, December 19, I went to [YAPPKATHON](https://www.yapp.co.kr/hackathon), a hackathon by YAPP × goorm held in Seongsu, Seoul. It was my first hackathon. Four people who had never met were put together as Team 13, built a service in a day, and won the 최우수상 ("Excellence Award"), which was second place.

![Holding the YAPPKATHON second-place board. My face is covered with a Santa emoji](./assets/award.jpg)

## The hackathon

It's a one-day hackathon where you plan, build and deploy with AI.

- **Teams**: You apply alone, and teams of four are drawn at random on the day. The event had 70 places, for a mix of YAPP members (29th cohort) and outside applicants.
- **Theme**: Only one keyword, "Christmas," is announced in advance. The second is revealed that morning. Ours was **Solo**, as in single.
- **Submission**: You build from 10:00 to 17:00 and submit the URL of a working web service.
- **Judging**: After a first round, five teams demo in the finals and a final round decides the ranking.

## What we built: Daeta Claus

Christmas and singles. Put the two together and we thought of people who have to work on Christmas. We built **a marketplace for finding someone to cover your Christmas shift**. Part-timers who want the day off find a substitute, and singles with no plans anyway earn money that day. "Daeta" (대타) is Korean for a substitute, hence Daeta Claus. Our pitch slogan was roughly "Got plans for Christmas? If you're single, you might as well work."

- The person who needs cover posts the shift, and applicants name the extra bonus they want and negotiate.
- The store owner opens a shared link, with no sign-up, and approves applicants.
- Once a deal is confirmed a chat room opens, and a deposit discourages no-shows.
- The home screen shows a "Christmas shift price" by the hour, like a stock chart.

<div class="gallery portrait">
<div>

![Worker home: a live chart of Christmas shift prices and shifts closing soon](./assets/worker-home.jpg)
<p class="caption">Worker home: shift prices</p>

</div>
<div>

![Requester home: shifts I posted and people available on Christmas](./assets/requester-home.jpg)
<p class="caption">Requester home</p>

</div>
<div>

![My deals: each application shows the offer and the owner-approval stage](./assets/my-deals.jpg)
<p class="caption">My deals: offers and approval</p>

</div>
</div>

The names and stores on screen are fake demo data.

## The day

After the keyword came out, we spent close to three hours doing nothing but planning. Talking through what to build and how took the whole morning. Around 1 p.m., eating the gimbap they gave us for lunch, I had the first prototype up, and from then until submission we had four hours to build.

We started building from the prototype our designer made in Figma. From then until submission it was a loop with the team: add a feature, fix it, add another, fix that. When the designer updated the design system or added things along the way, we worked those in too; I merged everyone's PRs, and whenever something looked off while using it we fixed it on the spot.

After submitting, we heard we'd made the final five. We threw together a presentation in a hurry, gave our demo, and took second place at the awards.

## Stack and deployment

- **Stack**: We used Bun to run both the frontend and the backend. The backend was Hono, the frontend React with TanStack Router, and the database was Bun's built-in SQLite. Chat used WebSockets, and the map used Leaflet with OpenStreetMap.
- **Deployment**: I ran the server on the laptop I'd brought and connected it to my domain through a Cloudflare tunnel. The team checked things at that URL from the start, and it's the URL we submitted.

We chose this because we only had seven hours. Bun ships with a server, a bundler and SQLite, so there's almost nothing to install or configure. With frontend and backend in one repo and one language (TypeScript), the structure stayed simple even with four people each working through their own AI. For deployment, instead of spending time setting up a cloud host, I used the laptop itself as the server. Change the code, restart the server, and it's live.

Using a laptop as the server had its own problem. After everything was submitted, I closed the lid out of habit, the laptop went to sleep, and the site went down while judging was still going on. I opened it right back up and turned on [Amphetamine](https://apps.apple.com/app/amphetamine/id937984704), a Mac app that keeps it awake even with the lid closed.

## The event

### What I liked

**They fed us really well.** I was happy all day.

- Morning: Paik's Coffee, Korean egg bread (gyeranppang), plus other drinks and snacks
- Late morning: desserts from Seongsu
- Lunch: gimbap, easy to eat while coding
- Afternoon: more Seongsu desserts
- Dinner: pizza and fried chicken

**The guide was really well done.** Before the event we got a link to a guide page by email. Check-in, the day's timeline, how to submit and the events were all laid out on one page, so there was almost nothing left to ask.

**I met people I'd learned from.** The judges were ZeroCho (Hyunyoung Cho) and Hyangro (Dongwook Lee), well-known developers in the Korean dev community. When I was studying to become a developer I learned a lot from their courses and writing, so seeing them in person was a real highlight.

**My teammates inspired me.** We were three developers and one designer. Apart from me, the two developers were students, and the designer was in their first year on the job. They all thought hard about what to build and how, and they were good.

**The room was buzzing.** Seeing the venue packed with people, I could tell everyone wants to build something with AI.

### What I'd change

**There wasn't enough time to make the slides.** The five finalists present, and we never thought we'd make it, so all we had was a rough summary, not a presentation. Once we got the news, we had to build the deck in whatever time was left before presenting. Next time I'd have the slides ready before submitting.

## What I learned

### What the AI did

**It really cut the time and the barrier to building things.** Figma impressed me most. In the Figma file our designer made, Claude linked the flow between screens with prototype connections, read the comments my teammates left and worked them in well.

### What people had to do

**People decided what to build.** Out of seven hours, our team spent three choosing a topic and how to approach it, and four building. When building gets fast, deciding what to build felt like the bigger part.

**People made the calls.** Which stack to use, what to do when something breaks and how to deploy fast weren't things the AI decided for us.

**Splitting the work became a job of its own.** One person with an AI can produce several screens in minutes, so four people each working with their own AI quickly end up touching the same things. So I gathered the plan, the requirements and every decision in one place in Notion, so teammates and their AIs all worked from the same context. I also set up the repo structure and how we'd merge work through PRs. Once we had a first version, everyone kept opening PRs, and since I had the most experience, I merged them, resolved the conflicts and made the calls.

### Where it still falls short

**Small details the spec doesn't mention fall through the cracks.** For example, the sign-up screen the AI built asked for a birth date and then asked for your age as well. Any UX the spec doesn't spell out still needs a person watching it.

## Closing

I came away thinking that software that used to take a lot of people can now be built by a few good ones. Four strangers shipped a service with dozens of screens in seven hours. Back when I was preparing to become a developer, building a portfolio service at a bootcamp, this much work took four of us more than two months.

On the way home, I kept thinking about this. The AI wrote most of the code that day. Looking back, my part was thinking through what to build with the team, picking the stack, cleaning up when things broke, and making calls while merging PRs. So if I want to be one of those "few good people," what should I get good at? Writing code fast no longer seems to be the answer, and I don't yet know what takes its place.

I didn't expect my first hackathon to bring this question so close to home, so I'm writing it down.
