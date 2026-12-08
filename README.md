# Web-BNMC

A static, five-page college website for Badri Narayan Mukteshwar College, Barhiya. The home page includes news, image slides and student testimonials.

[Open the live demo on Vercel](https://adityagit-bnmc-college.vercel.app)

## Local preview

From the repository root, run the following command, then open [localhost on port 8000](http://localhost:8000/).

```sh
python -m http.server 8000
```

## Pages and assets

| Page | Source |
| --- | --- |
| Home and notices | [index.html](index.html) |
| About the college | [about.html](about.html) |
| Principal's desk | [prinncipal.html](prinncipal.html) |
| Courses | [courses.html](courses.html) |
| Admissions | [admission.html](admission.html) |

The original filename for the principal's page is used throughout the site. Edit [style.css](style.css) for site styles. Bootstrap's [stylesheet](bootstrap.css) and [JavaScript bundle](bootstrap.bundle.min.js) are included locally.

## Verify a page change

Run `python tests/test_site.py` to check local links, unique IDs, current-page indicators, and carousel targets across the five pages. GitHub runs the same checks on pushes and pull requests.
