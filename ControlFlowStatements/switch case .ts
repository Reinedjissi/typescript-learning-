let idBouton = "btnDelete";

switch (idBouton) {
  case "btnUpdate":
    console.log("Mise à jour");
    break;
  case "btnDelete":
    console.log("Suppression");
    break;
  default:
    console.log("Action inconnue");
}
// Suppression
type Statut = "en_attente" | "validee" | "livree";

function message(statut: Statut): string {
  switch (statut) {
    case "en_attente":
      return "Commande en attente";
    case "validee":
      return "Commande validée";
    case "livree":
      return "Commande livrée";
    default:
      const inatteignable: never = statut;
      return inatteignable;
  }
}