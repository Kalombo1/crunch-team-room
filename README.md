# Crunch Pembroke Pines · Team room

A private meeting room where Kalombo meets the Crunch Hive agents. Each agent shows as a still picture with its own voice. No moving avatars.

Kept separate from the Kalombo club rooms. Nothing from kalombo.club is used here.

## Who sits at the table

| Seat | Agent | Job description |
| --- | --- | --- |
| 1 | Kick | NMU Welcome |
| 2 | Rosa | PT Retention Manager |
| 3 | Marco | PT Support |
| 4 | Sofía | PT Desk Manager |
| 5 | Maya | PT Sales Training (voice coming soon) |
| 6 | Elena | Corporate Wellness / Outreach (voice coming soon) |
| 7 | Luna | Content and Member Stories (voice coming soon) |

Every agent speaks English and Latin American Spanish. The EN / ES buttons set which language the room listens in and asks the agents to answer in.

## How it opens

The page holds nothing private. It opens from a link that carries the agents' numbers after the `#` sign, which browsers never send to a website.

- `index.html#room=<code>`: the room that stays, safe to bookmark. `<code>` is the agents' numbers in seat order, separated by commas and base64-encoded. Claude makes this link.
- Any other `#...`: a one-time link with short-lived passes, for when the agents are set to private.

Agent numbers are never written into these files.

## How a meeting runs

- **Talk**: press, speak, press again. The browser writes down what you said and hands it to the team.
- Say a name ("Rosa, what do you think?") to ask one person, or "everyone" / "todos" to hear from all.
- Press a seat to turn to that person. **Hear from everyone** goes round the table. **Next** skips ahead.
- **What was said** keeps the notes, with a Copy button. Nothing is saved anywhere else.

Voice works in Chrome, Edge and Safari. In other browsers, type instead.

## Files

- `index.html`, `room.css`, `room.js`: the room
- `img/gym.jpg`: a big Crunch club floor with a HIIT zone, blended from photos of real Crunch floors (AI-generated, with the real Crunch logo placed on the machines, walls, rig plates and lit sign)
- `img/kick.jpg`, `rosa.jpg`, `marco.jpg`, `sofia.jpg`, `maya.jpg`, `elena.jpg`, `luna.jpg`: photo-style portraits, AI-generated faces of fictional people, with the Crunch logo on their shirts
- `img/crunch-pt-logo.png`: the Crunch Personal Training logo

- A meeting runs up to 10 minutes, because each agent is set to end a conversation at 10 minutes. The clock turns orange near the end.
