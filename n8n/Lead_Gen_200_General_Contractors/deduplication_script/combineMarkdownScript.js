const pages = $input.first().json.data.data;

const combinedMarkdown = pages
    .map((p, i) => `--- PAGE ${i + 1} ---\n${p.markdown}`)
    .join('\n\n');

return [
    {
        json: {
            markdown: combinedMarkdown
        }
    }
];
