
# Quarto Project – Directory Structure


```text
my-data-science-website/
│
├── _quarto.yml                 # Main Quarto configuration
├── index.qmd                   # Homepage
├── about.qmd                   # About page
│
├── chapters/                   # Main content
│   ├── 01-introduction.qmd
│   ├── 02-statistics.qmd
│   ├── 03-data-visualization.qmd
│   ├── 04-machine-learning.qmd
│   └── 05-exercises.ipynb
│
├── data/                       # Datasets
│   ├── dataset.csv
│   └── example-data.csv
│
├── images/                     # Images and diagrams
│   ├── logo.png
│   └── project-diagram.png
│
├── styles/                     # Custom styling
│   └── custom.scss
│
├── scripts/                    # Additional Python scripts
│   └── helpers.py
│
├── requirements.txt            # Python dependencies
│
├── .gitignore                  # Git exclusions
│
└── .github/
    └── workflows/
        └── publish.yml         # GitHub Pages deployment
```

## Directory and File Descriptions

| File / Directory | Purpose |
|---|---|
| `_quarto.yml` | Main configuration: website structure, navigation, theme and output format. |
| `index.qmd` | Homepage of the website. |
| `about.qmd` | Information about the project. |
| `chapters/` | Main educational content, tutorials and exercises. |
| `data/` | Datasets used in examples and analyses. |
| `images/` | Images, diagrams and other visual assets. |
| `styles/` | Custom CSS / SCSS styling. |
| `scripts/` | Reusable Python scripts and helper functions. |
| `requirements.txt` | Python dependencies required by the project. |
| `.gitignore` | Specifies files and directories Git should ignore. |
| `.github/workflows/` | GitHub Actions workflows for automated deployment. |

## Important Notes

- `.qmd` files contain Markdown text, executable code and visualizations.
- `.ipynb` files are Jupyter notebooks that can be rendered by Quarto.
- `_quarto.yml` defines the website configuration and navigation.
- `_site/` is the generated HTML output directory (created automatically).
- `_freeze/` stores cached computational results when Quarto execution caching is enabled.
- `publish.yml` automates deployment to GitHub Pages.

## Python Environment

Install the required Python packages using:

```bash
pip install -r requirements.txt
```

Example `requirements.txt`:

```text
jupyter
pandas
numpy
altair
vega_datasets
```

## Rendering the Website

Preview the website locally:

```bash
quarto preview
```

Render the complete website:

```bash
quarto render
```

## Deployment

The website can be published through GitHub Pages using GitHub Actions.

Official documentation:
https://quarto.org/docs/publishing/github-pages.html
