# Portfolio Website

This is the repository for the code for my personal website where I display all my works, professional information and contact information.

It is a static website made with HTML, CSS and JavaScript, and it is deployed with GitHub Pages.

*Current State:* **In development**

*Last Update:* December 2026

## Pages

| File | Page |
| --- | --- |
| `index.html` | Work, the project list with the category submenu |
| `work.html` | Project detail, filled with the data of the project in the link, for example `work.html?project=pamela-card` |
| `about.html` | About |
| `contact.html` | Contact |

The design of each page is in the `mockups` folder, in desktop and mobile versions.

`portfolio.html` and `deletedworks.json` are no longer used, but are kept as an archive.

## Run Locally

The projects are loaded from `works.json`, so the website needs a local server. Opening the files directly in the browser does not work.

```
python3 -m http.server 8000
```

Then open http://localhost:8000

## Add a Project

Add a new object to `works.json`:

```json
{
  "id": 8,
  "link": "project-name",
  "title": "Project Name",
  "year": "2026",
  "description": "Project description",
  "cover": "images/projectname/cover.png",
  "category": "UX/UI, branding",
  "submenu": ["UX/UI"],
  "tools": "Figma",
  "images": [
    {
      "src": "images/projectname/1.png",
      "title": "",
      "description": ""
    }
  ],
  "videos": []
}
```

- The projects appear in the same order as in the file, `id` is only a number to identify them
- `link` is the name used in the project link, it has to be different for every project and without spaces. Changing it breaks the links that were already shared
- `cover` should have a 16:9 ratio, the `images` can have any ratio
- `category` is the text shown under "Areas" in the project detail
- `submenu` lists where the project appears in the submenu, in capital letters, and can have more than one: `TECHNICAL ART`, `3D`, `DEVELOPMENT`, `ILLUSTRATION`, `MOTION`, `UX/UI`

## Update the CV

The "Download CV" link in the contact page downloads `files/cv.pdf`. To update it, replace that file and keep the same name.
