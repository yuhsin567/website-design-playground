(() => {
  const concepts = [
    ['Moss & Morning','Lifestyle'],['Neon Afterhours','Nightlife'],['Paper Ritual','Editorial'],['Saffron Table','Food'],['Cloud Museum','Culture'],['Soft Systems','Product'],['Orbit Radio','Music'],['Sunday Market','Commerce'],['Saltwater Club','Travel'],['Little Greenhouse','Lifestyle'],
    ['Pixel Arcade','Nightlife'],['The Quiet Issue','Editorial'],['Citrus Kitchen','Food'],['Future Fossils','Culture'],['Pocket Weather','Product'],['Basement Frequencies','Music'],['Good Things Dept.','Commerce'],['Alpine Postcard','Travel'],['Houseplant Hotline','Lifestyle'],['Ultraviolet City','Nightlife'],
    ['Margin Notes','Editorial'],['Noodle Theory','Food'],['Museum of Almost','Culture'],['Kindred Calendar','Product'],['Tape Loop','Music'],['Objects & Other','Commerce'],['Train Window','Travel'],['Wildflower Index','Lifestyle'],['Laser Garden','Nightlife'],['Slow Reader','Editorial'],
    ['Sunday Sauce','Food'],['Deep Sea Archive','Culture'],['Tiny Task Club','Product'],['Stereo Bloom','Music'],['The Useful Store','Commerce'],['Desert Motel','Travel'],['Pollen Studio','Lifestyle'],['Chrome Dreams','Nightlife'],['Afterword','Editorial'],['Butter & Salt','Food'],
    ['Strange Planetarium','Culture'],['Focus Garden','Product'],['Echo Chamber','Music'],['Soft Goods','Commerce'],['Blue Hour Hotel','Travel'],['Woodland Notes','Lifestyle'],['Night Shift','Nightlife'],['Commonplace','Editorial'],['Market Day','Food'],['Future Nature','Culture'],
    ['Daily Orbit','Product'],['Velvet Frequencies','Music'],['Little Objects','Commerce'],['Postcard from Elsewhere','Travel'],['The Fern Room','Lifestyle'],['Electric Diner','Nightlife'],['Pulp Magazine','Editorial'],['Rice Paper','Food'],['Tiny Wonders','Culture'],['Moodboard Machine','Product'],
    ['Analog Weekend','Music'],['The Corner Shop','Commerce'],['Cabin No. 8','Travel'],['Soft Focus','Lifestyle'],['Disco Botanica','Nightlife'],['Index of Ideas','Editorial'],['Chili Crisp Club','Food'],['Wonder Cabinet','Culture'],['One Good Thing','Product'],['Stereo Picnic','Music'],
    ['Good Form Supply','Commerce'],['Coastal Routes','Travel'],['Garden After Rain','Lifestyle'],['Static Bloom','Nightlife'],['The Long Read','Editorial'],['Little Dumpling','Food'],['Archive of Air','Culture'],['Daylight Studio','Product'],['Quiet Noise','Music'],['Paper Parade','Commerce'],
    ['Mountain Standard','Travel'],['The Plant Parent','Lifestyle'],['Mirrorball Motel','Nightlife'],['Printed Matter','Editorial'],['Olive & Ember','Food'],['Small Universe','Culture'],['Habit House','Product'],['Moonroom Radio','Music'],['Found & Kept','Commerce'],['Faraway Familiar','Travel'],
    ['Dewdrop Society','Lifestyle'],['Arcade Bloom','Nightlife'],['Notes to Self','Editorial'],['Kettle & Kin','Food'],['Museum of Tomorrow','Culture'],['Brightside Timer','Product'],['Daydream FM','Music'],['Useful Magic','Commerce'],['Somewhere Slow','Travel'],['A Place to Grow','Lifestyle']
  ];
  const palettes = concepts.map((_, i) => {
    const hue = Math.round((i * 137.508 + 18) % 360);
    const tone = `hsl(${hue} ${24 + (i % 4) * 6}% ${92 - (i % 3) * 2}%)`;
    const deep = `hsl(${(hue + 165) % 360} 25% 19%)`;
    const accent = `hsl(${(hue + 8 + (i % 5) * 9) % 360} ${64 + (i % 3) * 7}% ${57 + (i % 2) * 7}%)`;
    return [tone, deep, accent];
  });
  const layouts = ['card','poster','editorial','dashboard','split'];
  const shapes = ['50%','8px','2px','50% 50% 8px 50%','4px 50% 50% 50%','50% 8px 50% 8px'];
  const descriptions = {
    Lifestyle:'A considered corner of the internet for slower everyday rituals.', Nightlife:'A vivid after-dark world with a pulse all its own.', Editorial:'A tactile reading room for thoughts worth keeping.', Food:'A warm, appetite-first invitation to gather around the table.', Culture:'A curious archive of objects, stories, and unexpected connections.', Product:'A friendly tool that makes one small part of the day feel easier.', Music:'A sonic little universe tuned to a feeling, not a genre.', Commerce:'A tiny storefront with a point of view and things worth finding.', Travel:'A pocket-sized escape with a fresh view around every corner.'
  };
  const examples = concepts.map(([name, category], i) => {
    const [tone, deep, accent] = palettes[i % palettes.length];
    return { id: i + 1, name, category, tone, deep, accent, layout: layouts[i % layouts.length], shape: shapes[i % shapes.length], description: descriptions[category], glyph: ['✳','◉','✦','↗','❋'][i % 5] };
  });
  window.PLAYGROUND_EXAMPLES = examples;
})();
