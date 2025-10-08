function showTip(item) {
  const tipBox = document.getElementById("style-tip");
  let tip = "";

  switch (item) {
    case "ring":
      tip = "Pair bold statement rings with neutral outfits to let your jewelry shine.";
      break;
    case "handbag":
      tip = "Choose a handbag that complements your silhouette—structured bags add polish.";
      break;
    case "necklace":
      tip = "Layer delicate necklaces for a chic, personalized look that transitions day to night.";
      break;
    default:
      tip = "";
  }

  tipBox.textContent = tip;
  tipBox.style.display = "block";
}
