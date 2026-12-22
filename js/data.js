// DATA FILE: edit the gallery details here.
// Each work: title, type ("Paintings" or "Serigraphs"), details ("Artist. Technique, year. Edition"), image path.
const SHOP = "M S Art Gallery";
const WHATSAPP = "919898854516"; // country code + number, digits only

const BIOS = {
 "Jyoti Bhatt": "Born 1934 in Bhavnagar, Gujarat. Painter, printmaker and photographer who studied at Baroda and at the Pratt Institute, New York.",
 "Naina Dalal": "Born 1935 in Baroda. Studied painting at Baroda, lithography in London and etching in New York. Known for sensitive studies of women’s lives.",
 "K. G. Subramanyan": "1924–2016. Painter, printmaker and teacher associated with Baroda and Santiniketan.",
 "Jogen Chowdhury": "Born 1939 in Faridpur. Studied in Kolkata and Paris. Known for his distinctive flowing line.",
 "Arpana Caur": "Born 1954 in Delhi. Painter whose work often addresses social and spiritual themes.",
 "Akbar Padamsee": "1928–2020. A leading figure of Indian modern art, known for heads and landscapes.",
 "Jeram Patel": "1930–2016. Gujarat-born abstract artist and founding member of Group 1890.",
 "Amit Ambalal": "Born 1943 in Ahmedabad. Became a full-time painter in 1979, after a career in business.",
 "Sanat Kar": "Born 1935. Bengal printmaker who taught at Santiniketan.",
 "Vrindavan Solanki": "Born 1942 in Gujarat. Known for figures drawn from rural Saurashtra."
};

const PAINTINGS = [
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "DLN Reddy. Etching, 2010. Edition 17/30",
  "image": "images/work-01.jpg"
 },
 {
  "title": "Head",
  "type": "Serigraphs",
  "details": "Artist name to be confirmed. Etching and engraving. Edition 17/30",
  "image": "images/work-02.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Vrindavan Solanki. Technique to be confirmed. Edition 17/30",
  "image": "images/work-03.jpg"
 },
 {
  "title": "Celestial Dreams",
  "type": "Serigraphs",
  "details": "Kavita Nayar. Technique to be confirmed. Edition 17/30",
  "image": "images/work-04.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Nirmalendu Das. Intaglio. Edition 17/30",
  "image": "images/work-05.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Artist name to be confirmed. Technique to be confirmed, 2010. Edition 17/30",
  "image": "images/work-06.jpg"
 },
 {
  "title": "Space",
  "type": "Serigraphs",
  "details": "Vilas Shinde. Etching, 2010. Edition 17/30",
  "image": "images/work-07.jpg"
 },
 {
  "title": "Wounds",
  "type": "Serigraphs",
  "details": "Ramendranath Kastha. Photopolymer etching, 2008. Edition 17/30",
  "image": "images/work-08.jpg"
 },
 {
  "title": "Totaram",
  "type": "Serigraphs",
  "details": "Jyoti Bhatt. Technique to be confirmed, 2010. Edition 17/30",
  "image": "images/work-09.jpg"
 },
 {
  "title": "Khavana gathya ne uthavani toph",
  "type": "Serigraphs",
  "details": "Jayanti Rabadia. Technique to be confirmed, 2010. Edition 17/30",
  "image": "images/work-10.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Amit Ambalal. Technique to be confirmed, 2010. Edition 17/30",
  "image": "images/work-11.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Atin Basak. Etching, 2008. Edition 17/30",
  "image": "images/work-12.jpg"
 },
 {
  "title": "Benches and Birds",
  "type": "Serigraphs",
  "details": "Naina Dalal. Etching, 2008. Edition 17/30",
  "image": "images/work-13.jpg"
 },
 {
  "title": "His Magical World",
  "type": "Serigraphs",
  "details": "Sushanta Guha. Technique to be confirmed, 2008. Edition 17/30",
  "image": "images/work-14.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "K. G. Subramanyan. Technique to be confirmed, 2009. Edition 17/30",
  "image": "images/work-15.jpg"
 },
 {
  "title": "Flower Child",
  "type": "Serigraphs",
  "details": "Rini Dhumal. Colour etching, 2008. Edition 17/30",
  "image": "images/work-16.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Rajan Fulari. Etching, 2008. Edition 17/30",
  "image": "images/work-17.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Kavita Shah. Etching and woodcut, 2009. Edition 17/30",
  "image": "images/work-18.jpg"
 },
 {
  "title": "Narcissist",
  "type": "Serigraphs",
  "details": "Vijay Bagodi. Technique to be confirmed, 2009. Edition 17/30",
  "image": "images/work-19.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Artist name to be confirmed. Technique to be confirmed, 2009. Edition 17/30",
  "image": "images/work-20.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Yashwant Shirwadkar. Technique to be confirmed, 2011. Edition of 200",
  "image": "images/work-21.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Yashwant Shirwadkar. Technique to be confirmed, 2011. Edition of 200",
  "image": "images/work-22.jpg"
 },
 {
  "title": "Matriarch",
  "type": "Serigraphs",
  "details": "Artist name to be confirmed. Lithography and planography, 2008. Edition 17/30",
  "image": "images/work-23.jpg"
 },
 {
  "title": "Majesty",
  "type": "Serigraphs",
  "details": "Artist name to be confirmed. Woodcut with chine-collé, 2009. Edition 17/30",
  "image": "images/work-24.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Yashwant Shirwadkar. Technique to be confirmed, 2011. Edition of 200",
  "image": "images/work-25.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Sanat Kar. Technique to be confirmed, 2008. Edition 17/30",
  "image": "images/work-26.jpg"
 },
 {
  "title": "Portrait",
  "type": "Serigraphs",
  "details": "P. D. Dhumal. Technique to be confirmed, 2009. Edition 17/30",
  "image": "images/work-27.jpg"
 },
 {
  "title": "Animal",
  "type": "Serigraphs",
  "details": "Jogen Chowdhury. Technique to be confirmed, 2008. Edition 17/30",
  "image": "images/work-28.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Jeram Patel. Technique to be confirmed, 2010. Edition 17/30",
  "image": "images/work-29.jpg"
 },
 {
  "title": "Ruin of an Old Village",
  "type": "Serigraphs",
  "details": "Pinaki Barua. Technique to be confirmed, 2008. Edition 17/30",
  "image": "images/work-30.jpg"
 },
 {
  "title": "Voice of Silence",
  "type": "Serigraphs",
  "details": "Asim Pal. Etching, 2008. Edition 17/30",
  "image": "images/work-31.jpg"
 },
 {
  "title": "Hunger",
  "type": "Serigraphs",
  "details": "Walter D'Souza. Woodcut, 2010. Edition 17/30",
  "image": "images/work-32.jpg"
 },
 {
  "title": "Life Circle V",
  "type": "Serigraphs",
  "details": "Uttam Kr Basak. Etching, 2008. Edition 17/30",
  "image": "images/work-33.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Artist name to be confirmed. Technique to be confirmed. Edition 17/30",
  "image": "images/work-34.jpg"
 },
 {
  "title": "Eye in the Storm",
  "type": "Serigraphs",
  "details": "Artist name to be confirmed. Intaglio, 2008. Edition 17/30",
  "image": "images/work-35.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Dattatraya Apte. Intaglio, 2008. Edition 17/30",
  "image": "images/work-36.jpg"
 },
 {
  "title": "Compassion",
  "type": "Serigraphs",
  "details": "Arpana Caur. Etching, 2008. Edition 17/30",
  "image": "images/work-37.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Avijit Roy. Chine-collé with stone lithograph, 2008. Edition 17/30",
  "image": "images/work-38.jpg"
 },
 {
  "title": "Fossil III",
  "type": "Serigraphs",
  "details": "Anandamoy Banerji. Technique to be confirmed, 2008. Edition 17/30",
  "image": "images/work-39.jpg"
 },
 {
  "title": "Money Plant",
  "type": "Serigraphs",
  "details": "Chippa Sudhakar. Intaglio and stencil, 2008. Edition 17/30",
  "image": "images/work-40.jpg"
 },
 {
  "title": "The Face",
  "type": "Serigraphs",
  "details": "Akbar Padamsee. Technique to be confirmed, 2009. Edition 13/45",
  "image": "images/work-41.jpg"
 },
 {
  "title": "He",
  "type": "Serigraphs",
  "details": "Jai Zarotia. Technique to be confirmed, 2010. Edition 17/30",
  "image": "images/work-42.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Yashwant Shirwadkar. Technique to be confirmed, 2011. Edition of 200",
  "image": "images/work-43.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Yashwant Shirwadkar. Technique to be confirmed, 2011. Edition of 200",
  "image": "images/work-44.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Yashwant Shirwadkar. Technique to be confirmed, 2011. Edition of 200",
  "image": "images/work-45.jpg"
 },
 {
  "title": "Untitled",
  "type": "Serigraphs",
  "details": "Yashwant Shirwadkar. Technique to be confirmed, 2011. Edition of 200",
  "image": "images/work-46.jpg"
 }
];

// Helpers shared by every version of the gallery
const artistOf = p => p.details.split(". ").slice(0,-2).join(". ");
const infoOf = p => p.details.split(". ").slice(-2).join(". ");
const IMG = p => p.image ? (window.BASE || "") + p.image : "";
