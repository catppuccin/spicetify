(async function catppuccin() {
  if (
    !(
      Spicetify.Platform &&
      Spicetify.React &&
      Spicetify.ReactDOM &&
      Spicetify.Config &&
      Spicetify.Platform.History
    )
  ) {
    setTimeout(catppuccin, 100);
    return;
  }

  // Accent colors
  const accents = [
    "none",
    "rosewater",
    "flamingo",
    "pink",
    "maroon",
    "red",
    "peach",
    "yellow",
    "green",
    "teal",
    "sapphire",
    "blue",
    "sky",
    "mauve",
    "lavender",
  ];

  // Create our own section matching spotifys style and structure
  const Section = Spicetify.React.memo(() => {
    const colorScheme = Spicetify.Config.color_scheme || "frappe";
    const initialValue =
      localStorage.getItem("catppuccin-accentColor") ?? "none";
    const [selectedValue, setSelectedValue] =
      Spicetify.React.useState(initialValue);

    Spicetify.React.useEffect(() => {
      const accent = selectedValue === "none" ? "text" : selectedValue;
      const properties = {
        "--spice-text": `var(--spice-${selectedValue})`,
        "--spice-button-active": `var(--spice-${selectedValue})`,
        "--spice-equalizer": document.querySelector(
          "body > script.marketplaceScript"
        )
          ? `url('https://github.com/catppuccin/spicetify/blob/main/catppuccin/assets/${colorScheme}/equalizer-animated-${accent}.gif?raw=true')`
          : `url('${colorScheme}/equalizer-animated-${accent}.gif')`,
      };

      Object.entries(properties).forEach(([property, value]) => {
        if (value.includes("none")) {
          document.documentElement.style.removeProperty(property);
        } else {
          document.documentElement.style.setProperty(property, value);
        }
      });

      if (initialValue !== selectedValue) {
        localStorage.setItem("catppuccin-accentColor", selectedValue);
      }
    }, [selectedValue]);

    return Spicetify.React.createElement(
      "div",
      { className: "x-settings-section" },
      [
        Spicetify.React.createElement(
          "h2",
          {
            "data-encore-id": "type",
            className:
              "TextElement-bodyMediumBold-textBase-text encore-text-body-medium-bold",
          },
          "Catppuccin"
        ),
        Spicetify.React.createElement("div", {
          className: "x-settings-row",
          "data-settings-row": "true",
        }, [
          Spicetify.React.createElement(
            "div",
            { className: "x-settings-firstColumn" },
            [
              Spicetify.React.createElement(
                "label",
                {
                  htmlFor: "catppuccin-accent-color",
                  className:
                    "TextElement-bodySmall-textSubdued-text encore-text-body-small",
                  "data-encore-id": "type",
                },
                "Choose an accent color"
              ),
            ]
          ),
          Spicetify.React.createElement(
            "div",
            { className: "x-settings-secondColumn" },
            [
              Spicetify.React.createElement("span", null, [
                Spicetify.React.createElement(
                  "select",
                  {
                    className: "main-dropDown-dropDown",
                    id: "catppuccin-accent-color",
                    dir: "auto",
                    value: selectedValue,
                    onChange: (event) => {
                      setSelectedValue(event.target.value);
                    },
                  },
                  accents.map((option) => {
                    return Spicetify.React.createElement(
                      "option",
                      {
                        key: option,
                        value: option,
                        selected: option === selectedValue,
                      },
                      option
                    );
                  })
                ),
              ]),
            ]
          ),
        ]),
      ]
    );
  });

  // Function to insert our section into the settings page
  function insertOption(name) {
    if (
      name !== "/preferences" &&
      name !== "/settings" &&
      !name?.includes("settings") &&
      !document.querySelector("[data-testid='settings-page']")
    ) return;

    let attempts = 0;
    const checkHeaderInterval = setInterval(() => {
      attempts += 1;
      const header = document.querySelector(".x-settings-headerContainer");

      if (header) {
        clearInterval(checkHeaderInterval);

        let sectionContainer = document.getElementById(
          "catppuccin-settings-section"
        );
        if (!sectionContainer) {
          sectionContainer = document.createElement("div");
          sectionContainer.id = "catppuccin-settings-section";
          Spicetify.ReactDOM.render(
            Spicetify.React.createElement(Section),
            sectionContainer
          );
        }

        if (
          sectionContainer.parentNode !== header.parentNode ||
          sectionContainer.previousSibling !== header
        ) {
          header.parentNode.insertBefore(sectionContainer, header.nextSibling);
        }
      } else if (attempts >= 100) {
        clearInterval(checkHeaderInterval);
      }
    }, 100);
  }

  // Hotload useEffect
  Spicetify.ReactDOM.render(
    Spicetify.React.createElement(Section),
    document.createElement("div")
  );

  // Initialize + Listener
  insertOption(Spicetify.Platform.History.location?.pathname);
  Spicetify.Platform.History.listen((event) => {
    insertOption(event.pathname);
  });
})();
