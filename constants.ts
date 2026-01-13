
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'skincare',
    name: 'Skincare',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4xRzX5RL2b2smFavqjR3KwuuZ73wqfCsTRNeW6DvyEjSa0VyX1ymmSp9CU2ZG0AdpsBlrzvAbegWxNalG6SM-jacQ-_uKqSGqIalMOQqLiDAjm1YAA60Z4Ye3hBmE0XGlMlNoio5bKf9q14I0LYpttgmUPFIL0jRYmnEBiKD0oU_yOQFapSuZxRBGGeNKI-ZjpLZ9yi7l2YGrWmvmIkUZ3HWNhf-6HBvGlELIjZMWmV11Qw28wmLieOT2PEuKxjCXobD4a3i5epBi',
    color: 'bg-rose-dust'
  },
  {
    id: 'makeup',
    name: 'Makeup',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACXvT4ypAA94SWGt4Yi1r8hJwba1IQ1LXRktmCgIFYXpn5-zaZloLONDZHzm4gsMzljz5ya1kXoaBJOK9lUzUt4NbI3fjTOuwKmmdACVGNqm8vYEPUP3ZyysHarGKnE_xEEFmrXF13VldzB2UTsWg4-z9JrSEske58PK9vcTbsUtYAMKTyIKosxpSRqQ1yMFLawDL44iuk-HTFJqucnLihChBmfXDXiHyJhgUMljU23dJXvPd-xADrFGJz0qUDw9axfRrvKZ3ZbUJs',
    color: 'bg-rose-dust'
  },
  {
    id: 'fragrance',
    name: 'Fragrance',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHS4raCD6M7QIZRB2p4_qtUHvB6E1gIZs1R3Fp4RxfRRamLd--NANqdPAiIgCQHvbwWrF4RMWDArRdU4aeYDX4bzMIhz_ZhBSYTaFy1qSCN6oj0GkhvaeS64kryc35SEBgkuoLl98eyDu3I6kBK8plgRjL9h0W2ZoL6KPoehqnjdEezwtve24H0EC02_aesSZRpxlcAlFciz6xYwe1Mbg703j2JaOFXdFBQpezZfl1cQx2cWrqzKyLJ9EjAo7ctptvHE6q2NW31vDl',
    color: 'bg-rose-dust'
  },
  {
    id: 'haircare',
    name: 'Haircare',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2yFfr0DVgdJfcVit8Z27mdmAgy7FzzqPiLfhefkdtUZlLQOgnHlVFbIWj-Sz95sECnC4sJxcLb5V2e_OSEclwNrNPXYuC1sYmM5DeHyblRahcw5sRoTDTsI6lKmgWvETI062tTo50sMsn5evmY3jWExtHVKs-1gFCxc8C_4gkO-gxawXJdNzQLPSjr0Dl2_zLCw_sWeiRqMefc2rBQQPA7FfVAhOzdQUZzdwu7wnHBBzXkE1vnNMoYBmnqFKZ5jLb7VrEDd8cJtes',
    color: 'bg-rose-dust'
  },
  {
    id: 'wellness',
    name: 'Wellness',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQKy134wHe_XrFE0kccp2cHd5zFx-yIVooPDf49-ixd9jQOMbfMu_R_CjgrkWBG4x9UrJDLNaZIiykdeq7b2H5m17KtKuT7wcdtdWj7fmfEE6wAEOWtjQqIAyptZEWExMCIeKdjJBxn3Zc-eteFFjd2HqjMu2Rv2oXZvUWgkR-IaQusGAc47I_H_TLZZl3TQSe_AReJNmZ7QoT1Zg3iMXSVSrfAlgwUEUYigCyjv8rO21RtE-1bMSGqUvZ5YZl3m20GmrYfg_7t5AG',
    color: 'bg-rose-dust'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'radiance-hydra-cream',
    name: 'Radiance Hydra-Cream',
    brand: 'GLOW',
    price: 120.00,
    rating: 4.9,
    description: 'Formulated with clinical-grade Hyaluronic Acid, stabilized Peptides, and sustainably sourced Edelweiss extract for 24-hour hydration and barrier protection. Our formula is paraben-free, sulfate-free, and dermatologically tested for sensitive skin types.',
    category: 'skincare',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpJF8dWoEvh1U7Wc6TzVqS8rMjBpJjwtQbTZsYBq5F456M_kf49wSPieXt8HeMjjFo-M-s40WY57UPVtT0Wq5rcPNTUPWNs6n28HTeTUs2Ghhl9jrOQqRATeGy7XZC73xnV1tuyYMHIQTxh2I_UtleduZokagc7Tr4hoZ_4T1B6sECgdB1fjOiAUFU7EWQpVxkGvFj-9ikJIK2DIc42d6f_MYF4y03UNCGbCif0NFEpaRd5-q0k5Lls-G-N3jl_QpPbc-VWYXarRh4',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCpJF8dWoEvh1U7Wc6TzVqS8rMjBpJjwtQbTZsYBq5F456M_kf49wSPieXt8HeMjjFo-M-s40WY57UPVtT0Wq5rcPNTUPWNs6n28HTeTUs2Ghhl9jrOQqRATeGy7XZC73xnV1tuyYMHIQTxh2I_UtleduZokagc7Tr4hoZ_4T1B6sECgdB1fjOiAUFU7EWQpVxkGvFj-9ikJIK2DIc42d6f_MYF4y03UNCGbCif0NFEpaRd5-q0k5Lls-G-N3jl_QpPbc-VWYXarRh4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCXHl3fRSpXunTZ2rMTlkyxs1f_A_lKciqoJjxGP14uWOzfDgcDcZnoRmWpUTWp82esBfkb7NDEvMMWn5yXXBjy2-Jiis5YhJA4GXvxOBrnKQal-5fNBJDhI7rUSqXSPqw4BH5hZAnGAnH9FNTNkfQqp9SOotK-c7PgQlI850oRil5fCr_Vj8tEh7YpzXoPKLuJm3pfxicNUIuArKNss2L-uiUs_pOKkiZbJKNYpNGwXpbavMwHKYFDkLgjfjA9A0OlsCWYokkI2QAq',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJm9FMn9Oa5QTba6W8ePSFtBW99iGr7Y89trs9eMXSnGF6rPzIcNGiKcd7bJs5yqT7nmc2ZGVu4uDTVeiDnU51r0rj0fYdhwM6ZmAJ3f2PyNpAhRYdmIVmesAZrlmLiBpJHTppNifHAh2jRnGN4QVHi1HmZ_So2On0ZP48s6vjdIA2y0l1vRzW2PzDo7owbUoUo2uSwKmfG3cIQJNdkqFL3NAstr4ibqLvL5OOelAxkyPUMo7TlC3vGKVqSlp6W5xHcTDMNEmmDhdG'
    ],
    ingredients: 'Hyaluronic Acid, Stabilized Peptides, Edelweiss Extract, Marine Botanicals.',
    howToUse: [
      'Apply to clean, dry skin every morning and evening.',
      'Massage a pea-sized amount onto the face and neck using upward strokes.',
      'Allow 2 minutes for complete absorption.'
    ],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'luminous-dew-serum',
    name: 'Luminous Dew Serum',
    brand: 'Flora Botanica',
    price: 84.00,
    rating: 4.8,
    description: 'A lightweight serum that provides an instant glass-skin finish while nourishing deep layers of the skin.',
    category: 'skincare',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_mQNBxz3ECWs2K6EVZUquZCGdCrocVKWSlpJMK4jR5bdNHRIY3Voev122C5MTLs04HRD_vrVZH6LOb9gHl8w5Te3vLlGgFcQytMzWC_uQxYr2zcBfztcHuXyqSA-0bKteYLFfB5qZWtH-Q18tO8f4RAiv2dGHZqxm4D4eTjEU0JbV8a92lQzwNK9CxSR1mhRRl6x8tYZX2uMIFlJUGx08WJ9mfDFGQ9GSZBGnNIR5xpCo3f8oxeX5attnXpDIdtg73jsyeV40L3bh',
    inStock: true,
    isNew: true
  },
  {
    id: 'midnight-recovery-oil',
    name: 'Midnight Recovery Oil',
    brand: 'Nocturne',
    price: 110.00,
    rating: 4.9,
    description: 'A potent nightly elixir that repairs the skin barrier and reduces fine lines while you sleep.',
    category: 'skincare',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3GVGZ6ddhmi2z28WrVJv0pdVnKBBE5_KBfrT0Yid0jnWpPase6dol1OPXlVauK2zM_45IZmvxUSAbqiU4f40TRijbE5Mm-CHNDAc-osjCcUuHfrGhL9QxvmgsLbgH-NmfSEj44Ls9vyFwuX6LzQDqyKeUvspSUg9Bztursur-FKn2XCY4sq9HWdTz4-8goXuPbd43DQlpK9nhn726i2weqORqAD0phkaB14mnjhTdWRAz2ZBFz0MTXRZyektE78ICMFxZmDuTAVTG',
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'luminous-silk-foundation',
    name: 'Luminous Silk Foundation',
    brand: 'GLOW',
    price: 65.00,
    rating: 4.8,
    description: 'A breathable foundation that provides medium coverage with a natural, silky glow.',
    category: 'makeup',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCJmkaBclga65ts45dJlRkgbcXGBD14XSIKOHqUyHf2NrMlaGQoOLV7dziPvFjc-lRJy4CqZVDbyVAd2ExDm24yjYv3l6CKHkzQ41ImHEHEN4zzvAaMTRRkb-58jMI48sWeBPyRPNH3jRTaGcGL39qIg5RWjAoqYz_COZjmXzml7FrKu-W-_gZ4CqSkVRJv6Zxl6BnAyinyk7V8_8A2LV-CMAlIVXWWUo-IfJHHieJtbI4E0YGNVjaBdCTVX-zHIylYRg2kwJa6FvV',
    inStock: true
  },
  {
    id: 'hydra-plump-acid',
    name: 'Hydra-Plump Acid',
    brand: 'GLOW',
    price: 42.00,
    rating: 4.9,
    description: 'Pure hyaluronic acid serum for intense hydration and plumpness.',
    category: 'skincare',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOpOnGnIikaiipm0L29TCs1_l1Bd4rnxxiYDbD5zb8sC8Lgqq0aV1CZNEX9gQbcxEOdpTT2xEEQwKeClQAtMlhjbmphHfWp8_iFHEXrrzdh8xCVKYjA81mavnjPc6X63SW-0-2mzcXQ-HogAgrf43LCvTxz1leuJ7OZ2zvWInl4v1g6pe_r4k7OqzO2NZd3S7Ah72ahpQq6nmUTVsfn5pAJkjusENBOLgEoxOMZtU0DHEbvE-L1xDU1kyDnfCKsozYmpIv2q0Gwhhs',
    inStock: true
  },
  {
    id: 'algae-peptide-cream',
    name: 'Algae Peptide Cream',
    brand: 'Oceanic',
    price: 65.00,
    rating: 4.7,
    description: 'Marine-based peptides that firm and brighten the skin.',
    category: 'skincare',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4p5JUZZffMnu7ifTk5N2jwJ7G2VlmNhfJEP4PVlN7SrhspATifbjAvRHsmpzDm2E9vdjQzWYE3A8ldw1WEKLrqOYS5NhgpolguAkFTfbJ6bhyoENCuxOmWZT3gYuwSh7IWwWpCw5ztGFV-liUDy1Z2QjwnEsyrqmc0H2mNx3OXMgPvv93KXO02Kehh8tdHZ0muVodtvBoom4qbxihpSlXIa-gUe0nTd0Q_kGoME_IBQ6dqUvHbaeKu9m3yDFV5lYtBx1n_KQ-gRO1',
    inStock: true
  }
];
