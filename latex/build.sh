#!/bin/sh
# Rebuild every project document and copy the PDFs the website serves into public/docs/.
# Needs XeLaTeX (TinyTeX is fine) and R with knitr + the packages used in sp500/report.Rnw.
set -e
cd "$(dirname "$0")"
xe() { Rscript -e "tinytex::xelatex('$1')" >/dev/null; }
(cd caurs && xe poster.tex && xe abstract.tex)
(cd covagent && xe slides.tex)
(cd sp500 && Rscript -e 'knitr::knit("report.Rnw", quiet = TRUE)' >/dev/null && xe report.tex && xe discussion.tex)
mkdir -p ../public/docs
cp caurs/poster.pdf     ../public/docs/caurs-2025-poster.pdf
cp caurs/abstract.pdf   ../public/docs/caurs-2025-abstract.pdf
cp covagent/slides.pdf  ../public/docs/covagent-presentation.pdf
cp sp500/report.pdf     ../public/docs/sp500-report.pdf
cp sp500/discussion.pdf ../public/docs/sp500-discussion.pdf
echo "PDFs updated in public/docs/"
