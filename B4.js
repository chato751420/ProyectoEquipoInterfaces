//B4
function onHobbyChange(checkbox) {
  const allCheckbox = document.getElementById("hobbyAll");
  const checkboxes = [...document.getElementsByName("hobby")].filter(
    (cb) => cb !== allCheckbox
  );

  if (checkbox === allCheckbox) {
    checkboxes.forEach((cb) => (cb.checked = allCheckbox.checked));
  }
  if (allCheckbox) {
    allCheckbox.checked = checkboxes.every((cb) => cb.checked);
  }

  const selectedHobbies = checkboxes
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);

  setFieldError("hobbies", validateHobbies(selectedHobbies));
}