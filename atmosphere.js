/* Original illustrated scenes; no private media in public assets. */
window.WONDER_ART = function(kind){
 const scenes={institute:'An enchanted winter academy beneath a starry sky',gate:'An illuminated magical gateway',grimoire:'An open enchanted book among the stars','dark-matter':'A mysterious cocoa cosmos','pink-moon':'A tiny civilization on a pink moon','liquid-luck':'A golden train to impossible destinations',shire:'A cozy round-door cottage',nebula:'A luminous purple cosmos',comfort:'A warm cabin and cocoa in a snowy landscape',wand:'A constellation instrument',midnight:'A mysterious midnight reserve',vessel:'An enchanted cup'};
 const key=Object.hasOwn(scenes,kind)?kind:'institute';
 return `<img class="wonder-art scene-art" src="art/${key}.${["wand","midnight","vessel"].includes(key)?"svg":"webp"}" alt="${scenes[key]}" width="1000" height="520" decoding="async">`;
};
