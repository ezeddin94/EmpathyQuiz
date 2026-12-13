# 💛 Empathy Quiz

> *Empathy is the ability to sense other people's emotions.*

Look at a series of illustrated people and rate **how much pain you see** in each picture, from **0** (none) to **10** (worst imaginable). At the end you get your empathy score.

### ▶️ [Play it in your browser](https://ezeddin94.github.io/EmpathyQuiz/)

![Preview of the quiz pictures](docs/preview.svg)

![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/SVG-FFB13B?logo=svg&logoColor=black)
![C#](https://img.shields.io/badge/C%23%20(original)-512BD4?logo=dotnet&logoColor=white)

## ✨ Features

- 🎨 **12 self-drawn illustrations.** Every picture is generated as SVG from a few parameters (pain level, skin tone, hair, props). No photo files, no copyright issues.
- 🔢 **0–10 rating scale.** The score is the average of all ratings, exactly like the original university version.
- 📊 **Result page** with a gauge, a bar for every picture and your earlier attempts (stored only in your browser).
- 💾 **Export** your answers as **JSON** (same structure as the original `data.txt`) or **CSV**.
- ⌨️ **Keyboard friendly:** `0`–`9`, `T` for 10, `←` `→` to navigate
- 📱 Works on mobile, supports dark mode, no build step, no dependencies

## 🧭 From university project to web app

| | Original (2022) | Web version |
|---|---|---|
| Platform | Windows Forms, .NET | Any browser |
| Pictures | Copy your own photos into `Images/` | 12 built-in SVG illustrations |
| Storage | `data.txt`, overwritten on every start | Browser storage + JSON/CSV export |
| Install | Visual Studio, build, run | Just open the link |

The original Windows Forms code is kept in the root of this repository (`Form1.cs`, `Model/`, `ImageQuizz.csproj`) as it was submitted.

## 🚀 Run locally

```bash
git clone https://github.com/ezeddin94/EmpathyQuiz.git
cd EmpathyQuiz/docs
python -m http.server 8000      # any static web server works
# open http://localhost:8000
```

(Opening `index.html` directly via `file://` does not work, because the app uses JavaScript modules.)

## 🧩 How it works

| File | Role |
|---|---|
| `docs/index.html` | The three screens: start, quiz, result |
| `docs/scenes.js` | Scene list and the SVG drawing code (`drawScene`) |
| `docs/app.js` | Quiz flow, scoring, history, export |
| `docs/style.css` | Layout, light/dark theme, rating colours |

Facial expressions are driven by one value per scene, `pain` from 0 to 1: the eyebrows lift and pull together, the eyes narrow and then squeeze shut, the mouth goes from a smile to a grimace, and sweat drops and tears appear at higher levels.

## ⚠️ Note

This is a small self-reflection game, **not a psychological test**. The score only shows how much pain you perceived in these pictures on average.
