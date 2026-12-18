const images = [
  "images/00DAE079-2192-4CA3-ADC3-AE1CD7D50318_4_5005_c.jpeg",
  "images/017094EC-39DC-428B-A32A-1E4508CDECBE_4_5005_c.jpeg",
  "images/024F0684-429C-4E4C-907E-75AE40179D89_4_5005_c.jpeg",
  "images/03AAAE8B-EA23-4120-8798-FFCA6F9A7699_4_5005_c.jpeg",
  "images/0726F657-A0EC-44EB-AB4B-1AB5B8C8E346_4_5005_c.jpeg",
  "images/0A20B88A-F4C2-4F33-8255-B9513A1DB7DE_4_5005_c.jpeg",
  "images/1BF6B1CF-7A3D-42D5-A479-AF8BC5C2ED15_4_5005_c.jpeg",
  "images/23600517-F7FE-4A7A-9A8D-D20E1893686A_4_5005_c.jpeg",
  "images/2549E5F7-14CA-4958-9DCF-DC81DB79E3DB_4_5005_c.jpeg",
  "images/29584870-681F-4D12-B6A3-1726B14FB5CF_4_5005_c.jpeg",
  "images/297D60CE-37AA-4674-8DEB-1246303BA080_4_5005_c.jpeg",
  "images/410C0F94-8512-4188-88FF-A72FADECD9F5_4_5005_c.jpeg",
  "images/440BAB4E-FEC2-4096-90D2-4B2F3831BE86_4_5005_c.jpeg",
  "images/45FD8D8B-C3F8-4F49-9A1D-05AFB0BC199C_4_5005_c.jpeg",
  "images/4A64BDD0-B482-4D48-B237-5611C69C216A_4_5005_c.jpeg",
  "images/4E1E38A5-BD47-4E55-9AF4-47B540271169_4_5005_c.jpeg",
  "images/50D08241-53FC-4A80-BA76-2B9C21D6EDB5_4_5005_c.jpeg",
  "images/548807C9-2ECF-4A7F-86C8-5ED93CA63D6B_4_5005_c.jpeg",
  "images/5E3DC2B2-2682-4AE3-BC55-5530300BE36C_4_5005_c.jpeg",
  "images/5F2FD4BC-9C0C-4A86-860D-0A85FCF136CF_4_5005_c.jpeg",
  "images/63FA4CEB-C052-46DA-87FC-E808A10C200B_4_5005_c.jpeg",
  "images/6C98B095-9204-4565-B982-1E5E2C88269C_4_5005_c.jpeg",
  "images/736C713A-9C62-4114-BF07-5F0FBB2EA0AC_4_5005_c.jpeg",
  "images/75EF8180-C8B3-4FBD-BB71-B66BA0DA4488_4_5005_c.jpeg",
  "images/7938F6EB-A16F-413E-8F73-EC9B16FA0363_4_5005_c.jpeg",
  "images/79BF044E-DEB4-437A-995D-6594A9B341BC_4_5005_c.jpeg",
  "images/8E58271D-F9FF-4E0E-BABF-3A802A602024_4_5005_c.jpeg",
  "images/90B66D14-38CF-45BE-B310-776F783398ED_4_5005_c.jpeg",
  "images/91FDAC18-5895-461E-AF3F-459B05508AC0_4_5005_c.jpeg",
  "images/96E6B487-3969-486C-8CC4-B638D6854E95_4_5005_c.jpeg",
  "images/9DE67A07-A4C6-4F23-BBF7-BC06EA66688B_4_5005_c.jpeg",
  "images/A05D3774-53A0-402A-A261-91E8F7AC04A8_4_5005_c.jpeg",
  "images/A1F2055F-9582-4EA8-A357-08616FF3AFE5_4_5005_c.jpeg",
  "images/A56BFFB5-68D2-4126-840D-CEC9025A1675_4_5005_c.jpeg",
  "images/AE480C51-1450-4A95-A08A-8EE0FC99D6D1_4_5005_c.jpeg",
  "images/B29763AA-C470-4EB8-ACD9-518899732E17_4_5005_c.jpeg",
  "images/B3DD0871-3753-4DD6-A378-5569DB1CB3B5_4_5005_c.jpeg",
  "images/C3600969-7730-4F50-B141-3F71B971CAAE_4_5005_c.jpeg",
  "images/C39D68B8-704A-4006-AD4B-609F031317A4_4_5005_c.jpeg",
  "images/C9704CF6-06EE-4434-9BF0-C642F7B27CF1_4_5005_c.jpeg",
  "images/CA4FB172-0858-4FCD-A50F-F1435656CF93_4_5005_c.jpeg",
  "images/CC0A7B41-F665-4E56-A06E-9AB112F0FDC8_4_5005_c.jpeg",
  "images/CE4A4365-E607-4172-87AC-815FCB2B936D_4_5005_c.jpeg",
  "images/D7DFD022-1BEF-4088-9BF2-7B9796466D50_4_5005_c.jpeg",
  "images/DAB9F783-DB17-481C-9E30-50072A9171D8_4_5005_c.jpeg",
  "images/DD0F7EEB-3160-4823-AE98-4E35AC608223_4_5005_c.jpeg",
  "images/DD972F63-8BE5-4DAA-9BD5-8D40F6BEFA3E_4_5005_c.jpeg",
  "images/E4ACEB7C-EC09-4171-BC05-2D3AA3854768_4_5005_c.jpeg",
  "images/E93365A0-8F3E-4B30-970B-59C28FB011BD_4_5005_c.jpeg",
  "images/EA17995C-1F2F-4193-A6A1-A6A79CC1DB96_4_5005_c.jpeg",
  "images/EF7EDD81-F09C-48FE-B245-AF3CB6388FB3_4_5005_c.jpeg",
  "images/F019D0AA-9944-424A-ABDA-A9ACB6639E57_4_5005_c.jpeg",
  "images/F12E5598-EAFA-47BA-85C5-62C4D0E20E49_4_5005_c.jpeg",
  "images/F50EE79B-4379-401A-AD62-4626EC7EB5C9_4_5005_c.jpeg"
];

const gallery = document.querySelector("#gallery");
const lightbox = document.querySelector("#lightbox");

if (gallery && lightbox) {
  const lightboxImage = lightbox.querySelector("img");

  images.forEach((src, index) => {
    const button = document.createElement("button");
    button.className = "gallery-item";
    button.type = "button";
    button.setAttribute("aria-label", `Open project photo ${index + 1}`);

    const image = document.createElement("img");
    image.src = src;
    image.alt = `European Craftsman project ${index + 1}`;
    image.loading = index < 6 ? "eager" : "lazy";

    button.append(image);
    button.addEventListener("click", () => {
      lightboxImage.src = src;
      lightboxImage.alt = `European Craftsman project ${index + 1}`;
      lightbox.showModal();
    });
    gallery.append(button);
  });

  document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector("#nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
