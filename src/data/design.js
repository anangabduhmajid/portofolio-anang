export const designs = [
  {
    src: './images/design/Poster%20Kopi%20Mata%20hati%20pert%2021.jpg',
    alt: 'Poster promosi Kopi Mata Hati dengan ilustrasi kedai dan informasi menu',
  },
  {
    src: './images/design/Poster%20UAS%20Real.jpg',
    alt: 'Poster desain tugas UAS bertema promosi Kopi Mata Hati',
  },
  {
    src: './images/design/uts%20anang%20abduh%20majid%20(2).jpg',
    alt: 'Karya desain tugas UTS dengan identitas visual Kopi Mata Hati',
  },
  {
    src: './images/design/Poster%20Iseng.jpg',
    alt: 'Eksperimen poster Kopi Mata Hati dengan foto model',
  },
  {
    src: './images/design/typograpy%20pert%2018.png',
    alt: 'Latihan tipografi Kopi Mata Hati dengan tulisan berulang',
  },
  {
    src: './images/design/Ultah%20Keysa%20Real.png',
    alt: 'Poster ulang tahun Keysa dengan foto anak dan desain bernuansa biru',
  },
  {
    src: './images/design/kopi%20logo.jpg',
    alt: 'Logo produk kopi Mata Hati dengan simbol biji kopi',
  },
  {
    src: './images/design/SENJA%202.png',
    alt: 'Karya visual bertema senja',
  },
  {
    src: './images/design/Screenshot%202023-10-31%20163228.png',
    alt: 'Poster penerimaan mahasiswa baru Sistem Informasi Universitas Pamulang dengan foto model',
  },
  {
    src: './images/design/ID-CARD.gif',
    alt: 'Desain kartu identitas Kopi Mata Hati dengan foto dan detail pemilik',
  },
].map((design, i) => ({ ...design, number: String(i + 1).padStart(2, '0') }))
