/* Digital Queen Studio — tarifs 2027 (source : catalogue) */
const WA = "2250160894865";
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

const SERVICES = {
  marketing: { title: "DQS Digital Marketing", groups: [{ name: "Community management — forfaits mensuels", tiers: [
    ["DQS Essentiel", "1 réseau social + 8 publications/mois + calendrier éditorial", "75 000 FCFA/mois"],
    ["DQS Standard", "2 réseaux + 12 publications/mois + modération + suivi", "125 000 FCFA/mois"],
    ["DQS Premium", "3 réseaux + 16 publications/mois + stories + stratégie + rapport mensuel", "200 000 FCFA/mois"],
    ["DQS Excellence", "Gestion renforcée + contenus vidéo + campagnes + suivi stratégique", "275 000 FCFA/mois", 1]]}],
    note: "Le contrat précise le nombre de visuels, vidéos et stories, la fréquence, la modération et les délais de validation. Le budget publicitaire sponsorisé est payé séparément." },
  design: { title: "DQS Creative Design", groups: [
    { name: "Logos et identité", tiers: [
      ["Logo simple", "Création d’un logo simple", "25 000 FCFA"],
      ["Logo professionnel", "Logo professionnel pour votre marque", "40 000 FCFA"],
      ["Identité visuelle complète", "Logo + charte graphique + déclinaisons", "75 000 - 120 000 FCFA", 1]]},
    { name: "Affiches, flyers et cartes", tiers: [
      ["Affiche simple", "Affiche publicitaire simple", "7 500 FCFA"],
      ["Affiche professionnelle", "Affiche publicitaire professionnelle", "12 500 FCFA"],
      ["Flyer recto-verso", "Flyer deux faces", "15 000 FCFA"],
      ["Carte de visite", "Carte de visite imprimable", "10 000 FCFA"],
      ["Dépliant publicitaire", "Dépliant", "À partir de 20 000 FCFA"]]}],
    note: "Impression, livraison physique et achats de supports non compris. Propositions et retouches définies dans le devis." },
  web: { title: "DQS Web Solutions", groups: [{ name: "Votre vitrine en ligne", tiers: [
    ["One Page", "Site d’une page, présentation claire de votre activité", "75 000 FCFA"],
    ["Vitrine classique", "Site vitrine de plusieurs pages", "150 000 FCFA"],
    ["Vitrine professionnelle", "Site vitrine complet et sur mesure", "250 000 FCFA", 1],
    ["Carte de visite digitale", "Votre carte accessible par lien et QR code", "20 000 FCFA"],
    ["Maintenance web", "Mises à jour et suivi de votre site", "15 000 - 25 000 FCFA/mois"]]}],
    note: "Selon le nombre de pages, fonctionnalités, contenus et intégrations. Nom de domaine, hébergement et licences facturés séparément. Réservation, paiement ou espace membre : devis spécifique." },
  video: { title: "DQS Audiovisuel", groups: [{ name: "Montage vidéo et production", tiers: [
    ["Vidéo courte", "Montage de 30 à 60 secondes", "15 000 FCFA"],
    ["Vidéo publicitaire", "Montage publicitaire", "25 000 - 40 000 FCFA"],
    ["Vidéo promotionnelle pro", "Production professionnelle", "50 000 - 75 000 FCFA"],
    ["Montage d’interview", "Montage d’interview", "30 000 - 50 000 FCFA"],
    ["Reportage simple", "Tournage + montage", "75 000 - 125 000 FCFA"],
    ["Reportage événementiel", "Couverture d’événement", "100 000 - 200 000 FCFA"],
    ["Film institutionnel", "Film de présentation de votre structure", "Sur devis", 1]]}],
    note: "Sur vos séquences, le devis porte sur le montage. Tournages organisés avec des partenaires. Déplacements, matériel, équipe, voix off et musique sous licence peuvent s’ajouter." },
  academy: { title: "DQS Academy", groups: [{ name: "Formations et accompagnement", tiers: [
    ["Facebook professionnel", "Initiation à Facebook professionnel", "15 000 FCFA"],
    ["Facebook & Instagram", "Gestion de Facebook et Instagram", "25 000 FCFA"],
    ["Visuels avec Canva", "Création de visuels avec Canva", "20 000 FCFA"],
    ["Community management", "Formation complète en community management", "50 000 FCFA", 1],
    ["Accompagnement individuel", "Séance personnalisée", "10 000 FCFA/séance"],
    ["Petit groupe", "Formation en petit groupe", "15 000 FCFA/participant"]]}],
    note: "En individuel, en groupe ou en entreprise. Programme, durée, objectifs, exercices et supports définis pour chaque formation. Frais de déplacement à préciser." },
  consulting: { title: "DQS Consulting", groups: [{ name: "Conseil et stratégie digitale", tiers: [
    ["Diagnostic", "Diagnostic de présence numérique", "Sur devis"],
    ["Audit", "Audit et recommandations de communication", "Sur devis"],
    ["Stratégie digitale", "Élaboration d’une stratégie digitale", "Sur devis", 1],
    ["Lancement numérique", "Accompagnement au lancement", "Sur devis"],
    ["Conseil ponctuel", "Conseil à la demande", "Sur devis"]]}],
    note: "Tarifé selon le périmètre, le nombre de canaux étudiés, les livrables attendus et la durée de l’accompagnement." }
};

const dlg = document.getElementById("tarifs");
function openTarifs(key) {
  const s = SERVICES[key];
  dlg.querySelector(".m-head h3").textContent = s.title;
  dlg.querySelector(".m-body").innerHTML = s.groups.map(g =>
    `<h4>${g.name}</h4><div class="tiers">` +
    g.tiers.map(t => `<div class="tier${t[3] ? " star" : ""}"><h5>${t[0]}${t[3] ? " ✦" : ""}</h5><p>${t[1]}</p><div class="tp">${t[2]}</div></div>`).join("") +
    `</div>`).join("") + `<p class="note">${s.note}</p>`;
  dlg.querySelector(".m-foot a").href = wa(`Bonjour, je souhaite commander le service ${s.title}.`);
  dlg.showModal();
}
document.querySelectorAll("[data-tarifs]").forEach(b => b.addEventListener("click", () => openTarifs(b.dataset.tarifs)));
dlg.querySelector(".m-x").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

/* Menu mobile + lien actif */
const menu = document.getElementById("menu"), burger = document.getElementById("burger");
burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
const links = [...menu.querySelectorAll("a[href^='#']")];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
links.forEach(l => { const t = document.querySelector(l.getAttribute("href")); if (t) io.observe(t); });

/* Formulaire → WhatsApp */
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  window.open(wa(`Bonjour Digital Queen Studio, je suis ${f.get("nom")} (${f.get("email")}). Service : ${f.get("service")}. ${f.get("message")}`), "_blank");
});
