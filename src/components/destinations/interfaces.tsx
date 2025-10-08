import images from '../../images/images';
interface Country {
  id: number;
  name: string;
  flag: string;
}

interface Operator {
  operatorName: string;
  networkType: string;
}

interface LocationNetwork {
  locationName: string;
  locationLogo: string;
  operatorList: Operator[];
}

interface TopUps {
  id: number;
  name: string;
  volume: string;
  speed: string;
  duration: string;
  durationUnit: string;
  markup_retail_price: number;
  markup_retail_price_aud: number;
  plan_currency: string;
  plan_price: number;
}

interface Plan {
  id: number;
  volume: string;
  speed: string;
  duration: string;
  durationUnit: string;
  plan_duration_type: string;
  markup_retail_price_aud: number;
  markup_retail_price: number;
  plan_currency: string;
  plan_price: number;
  supported_countries: Country[];
  location_network_list: LocationNetwork[];
  topUps: TopUps[];
}

interface PackageModalProps {
  show: boolean;
  handleClose: () => void;
  plan: Plan;
  country: Country;
  pageType?: string;
  packageType?: string;
}

const chunkArray = (array: any[], chunkSize: number) => {
  const results = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    results.push(array.slice(i, i + chunkSize));
  }
  return results;
};

const iphoneImages = [
  images.iphone1.src,
  images.iphone2.src,
  images.iphone3.src,
  images.iphone4.src,
];
 const androidImages = [
  images.android1.src,
  images.android2.src,
  images.android3.src,
  images.android4.src,
];

const androidIphoneSteps = [
  {
    name: "Australia",
    "planNote": " All Baztel plans are prepaid with no hidden fees. Make sure your device supports eSIM before purchase.",
    "howAndroid": "Follow these simple steps to activate your BazTel eSIM Australia - no tech skills needed.",
    "howIphone": "Switching to BazTel's eSIM Australia is simple. Follow these easy steps to stay connected with the best eSIM plans Australia offers.",
    iphoneSteps: [{ key: 'Open settings', value: 'Unlock your iPhone, go to Settings, and tap Mobile Data to begin setting up your Australia eSIM.' },
    { key: 'Go to Mobile Service', value: 'Inside Mobile Services, choose Add eSIM to get started with your eSIM Australia prepaid plan.' },
    { key: 'Setup Mobile Services', value: 'Choose Use QR Code in the setup screen. It’s the fastest way to activate your best eSIM plans Australia-wide.' },
    { key: 'Open Photos', value: 'Open your photo gallery and scan the QR code sent to you. Your eSIM Australia tourist plan will start working instantly.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Tap on your phone’s Settings and select Network & Internet to get started with your Australia eSIM.' },
    { key: 'Select SIMs Option', value: 'Under Network & Internet, tap SIMs to manage your mobile plans and begin adding your new eSIM Australia prepaid.' },
    { key: 'Add New eSIM', value: 'Tap Add SIM and follow the prompts to link your BazTel eSIM - ideal for locals or eSIM Australia tourist plans.' },
    { key: 'Scan QR Code', value: 'Choose Set up eSIM and scan the QR code you received. Your BazTel connection will activate in just a few seconds.' }
    ]
  },
  {
    name: "Canada",
    "planNote": "All sales are final once your eSIM is activated. Please confirm that your device is unlocked and eSIM-compatible before making a purchase.",
    "howAndroid": "Follow these simple steps to activate your BazTel eSIM Australia - no tech skills needed.",
    "howIphone": "Getting started with your BazTel eSIM on an Android device is easy. Just follow these quick steps to activate your connection and go online without swapping SIM cards.",
    iphoneSteps: [
      { key: 'Open settings', value: 'Go to your iPhone’s Settings and tap Cellular or Mobile Data.' },
      { key: 'Go to Mobile Service', value: 'Under Cellular Settings, tap Add eSIM to start the activation process.' },
      { key: 'Setup Mobile Services', value: 'Choose Use QR Code when prompted. This allows your iPhone to scan and recognize the BazTel eSIM profile.' },
      { key: 'Open Photos', value: 'If your QR code was emailed or saved as an image, open your Photos and scan it directly from there. Your BazTel eSIM will be ready to use in minutes.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to your phone’s Settings and tap on Connections or Network & Internet.' },
    { key: 'Open SIM Manager', value: 'Scroll down and tap SIM Manager or Mobile Network depending on your device model.' },
    { key: 'Tap Add eSIM', value: 'Inside SIM Manager, select Add eSIM. Your phone will now get ready to connect a new profile.' },
    { key: 'Scan QR Code', value: 'Choose Scan QR Code and point your camera at the BazTel eSIM QR code you received. Setup completes in seconds.' }
    ]

  },
  {
    name: "France",
    "howAndroid": " eSIM availability and compatibility may vary by device and network in France. Please check before purchase to ensure smooth activation.",
    "howIphone": "Activating your eSIM card France on an iPhone is simple. Just follow these quick steps to start using your France eSIM prepaid plan instantly.",
    "planNote": " All Baztel plans are prepaid with no hidden fees. Make sure your device supports eSIM before purchase.",
    iphoneSteps: [{ key: 'Open settings', value: 'Go to your iPhone’s Settings and tap Mobile Data to manage your network options.' },
    { key: 'Go to Mobile Service', value: 'Select Add eSIM to begin setup. If you’ve already chosen to buy eSIM France, this is where you activate it.' },
    { key: 'Setup Mobile Services', value: 'Choose Use QR Code and prepare to scan your eSIM France code from your email.' },
    { key: 'Open Photos', value: 'If you saved the QR code in your gallery, open the image and scan it directly to activate your eSIM prépayée France.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to Settings on your phone and tap Network & Internet to begin.' },
    { key: 'Select SIMs Option', value: 'In the SIMs section, choose Add SIM to begin the process of setting up your eSIM card France.' },
    { key: 'Select Add eSIM', value: 'Choose the option to Add eSIM or Scan QR Code. This is where your eSIM France gets activated.' },
    { key: 'Scan the Code', value: 'Scan the QR code sent to your email after you buy eSIM France. That’s it - your eSIM prépayée France is ready to use.' }
    ]

  },
  {
    name: "Germany",
    "howAndroid": "Setting up your Germany eSIM on Android takes just a few taps. Follow these easy steps to activate your BazTel eSIM.",
    "howIphone": "Setting up your eSIM for Germany is quick and easy. Just follow these simple steps to get started.",
    "planNote": " Make sure your phone is unlocked and eSIM-compatible before purchase. Activation is fast, but only works on supported devices.",
    iphoneSteps: [{ key: 'Open settings', value: 'Go to your iPhone settings and scroll down to find Mobile Services.' },
    { key: 'Go to Mobile Service', value: 'Tap on Mobile Services, then select Add eSIM to begin the setup.' },
    { key: 'Setup Mobile Services', value: 'Choose the Use QR Code option and get ready to scan your BazTel eSIM code.' },
    { key: 'Open Photos', value: 'If your QR code was saved as an image, open your Photos app and scan the code directly from there.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Tap on your phone’s Settings and select Network & Internet.' },
    { key: 'Choose Mobile Network', value: 'Under Network & Internet, go to SIMs or Mobile Network, depending on your phone model.' },
    { key: 'Tap "Add SIM"', value: 'Choose Add SIM to begin the eSIM setup process.' },
    { key: 'Scan Your QR Code', value: 'Select Use QR code and scan the BazTel eSIM you received via email or saved in your gallery.' }
    ]


  },
  {
    name: "Thailand",
    "howAndroid": "Getting your eSIM for Thailand set up on Android is quick and doesn’t need any tech skills. Whether you’re a tourist or a frequent traveller, follow these four simple steps to activate your Thailand eSIM in minutes.",
    "howIphone": "Getting started with your eSIM for Thailand is quick and hassle-free. Whether you're a tourist or a business traveler, BazTel’s setup works smoothly — no store visits, no paperwork.",
    "planNote": " All sales are final once your eSIM is activated. Please confirm that your device is unlocked and eSIM-compatible before making a purchase.",
    iphoneSteps: [{ key: 'Open settings', value: 'Tap on Mobile Data or Cellular from your iPhone settings.' },
    { key: 'Go to Mobile Service', value: 'Select Add eSIM to begin installing your Thailand eSIM.' },
    { key: 'Setup Mobile Services', value: 'Choose Use QR Code and scan the one received from BazTel.' },
    { key: 'Open Photos', value: 'If your QR is saved as an image, scan it directly from your photo gallery.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to your phone’s Settings and tap on Connections or Network & Internet.' },
    { key: 'Go to SIM Manager', value: 'Scroll down to find SIM Manager. Tap on it and select Add eSIM to start setup.' },
    { key: 'Choose Scan QR Code', value: 'Select the Scan QR Code option to activate your eSIM Thailand tourist plan instantly.' },
    { key: 'You’re Connected', value: 'Once scanned, your Thailand eSIM gets added automatically. No physical SIM, no roaming stress.' }
    ]
  },
  {
    name: "United Arab Emirates",
    "howAndroid": "Installing your UAE eSIM on Android is quick and fully digital.",
    "howIphone": "Get started with your UAE eSIM in just a few taps on your iPhone.",
    "planNote": "All sales are final once your eSIM is activated. Please confirm that your device is unlocked and eSIM-compatible before making a purchase.",
    iphoneSteps: [{ key: 'Open settings', value: 'Head to your iPhone’s Settings and tap Mobile Data or Cellular.' },
    { key: 'Go to Mobile Service', value: 'Inside Mobile Data, tap Add eSIM to begin installing your eSIM UAE plan.' },
    { key: 'Setup Mobile Services', value: 'Choose Use QR Code — scan the one BazTel sent to you when you bought your eSIM Dubai online.' },
    { key: 'Open Photos', value: 'If you’ve saved the QR in your gallery, scan directly from Photos. Your eSIM for UAE will activate instantly.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to Settings and tap on Connections or Network & Internet, depending on your device.' },
    { key: 'Open SIM Manager', value: 'Scroll to SIM Manager or Mobile Network Settings and tap Add eSIM to start setup.' },
    { key: 'Choose Scan QR Code', value: 'Select Scan QR Code. Open your email and scan the UAE eSIM QR BazTel sent after your purchase.' },
    { key: 'You are Connected', value: 'Your eSIM for Dubai will now be live — no delays, no plastic SIM cards.' }
    ]

  },
  {
    name: "United States",
    "howAndroid": "Get your US mobile eSIM working in just a few taps. Follow these steps to set up your prepaid eSIM US on any Android phone.",
    "howIphone": "Setting up your US eSIM is quick and easy - just follow these four steps to get connected with your prepaid eSIM US.",
    "planNote": " Get started instantly with our US mobile eSIM - no physical SIM needed. Perfect for prepaid eSIM US and US cellular eSIM users on the go.",
    iphoneSteps: [{ key: 'Launch Settings', value: 'On your iPhone, open Settings and scroll down to find the Mobile Services section. This is where you’ll begin setting up your US mobile eSIM.' },
    { key: 'Add a New eSIM', value: 'Inside Mobile Services, tap on Add eSIM. This feature allows you to activate your eSIM US mobile without needing a physical SIM card.' },
    { key: 'Use QR Code to Activate', value: 'Choose the option to Use QR Code. It’s the fastest way to activate your US cellular eSIM and start using your data plan right away.' },
    { key: 'Scan from Photos', value: 'Open your gallery and select the QR code image. Once scanned, your prepaid eSIM US will activate automatically.' }
    ],
    androidSteps: [{ key: 'Launch Settings', value: 'Open your phone’s Settings and go to Network & Internet. This is where your US eSIM setup begins.' },
    { key: 'Access SIM Options', value: 'Tap on SIMs to see your available connections. Here’s where you’ll add your new eSIM US mobile for data and calls.' },
    { key: 'Tap Add SIM', value: 'Select Add SIM to start the process. It works with all major carriers offering US cellular eSIM services.' },
    { key: 'Scan the eSIM QR Code', value: 'Use your phone’s camera or image gallery to scan the eSIM QR code. Your US mobile eSIM will be ready in seconds.' }
    ]
  },
  {
    name: "United Kingdom",
    "howAndroid": "Follow these simple steps to activate your BazTel eSIM - no tech skills needed.",
    "howIphone": "Setting up BazTel eSIM on your Android phone is quick and easy—just follow these steps.",
    "planNote": "All purchases are non-refundable once the eSIM is activated. Make sure your device supports eSIM before completing the order.",
    iphoneSteps: [{ key: 'Open settings', value: 'Go to your iPhone’s Settings and tap Mobile Data.' },
    { key: 'Go to Mobile Service', value: 'Select “Add eSIM” to begin the setup process.' },
    { key: 'Setup Mobile Services', value: 'Choose Use QR Code and get ready to scan your BazTel eSIM.' },
    { key: 'Open Photos', value: 'Open your phone’s Photos, find the QR code image, and scan it to complete the process.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to your phone’s Settings and search for Network & Internet.' },
    { key: 'Tap on Mobile Network', value: 'Under Network & Internet, tap on SIMs or Mobile Network.' },
    { key: 'Add eSIM', value: 'Tap on Add SIM or Add eSIM to begin the setup.' },
    { key: 'Scan QR Code', value: 'Follow the prompt to Scan the QR code you received from BazTel and activate your eSIM.' }
    ]
  },
  {
    name: "Japan",
    "howAndroid": "Activating your eSIM for Japan on an Android device is fast and simple. No need to visit a store or insert a SIM - just follow these easy steps.",
    "howIphone": "Getting your eSIM for Japan on an iPhone is quick and easy. Just follow these simple steps to activate your plan and stay connected while you travel.",
    "planNote": " Make sure your phone is unlocked and supports eSIM before purchasing. This ensures quick activation and smooth connectivity across Japan.",
    iphoneSteps: [{ key: 'Open settings', value: 'Go to your iPhone settings and tap Mobile Data. This is where you will add your new Japan eSIM.' },
    { key: 'Go to Mobile Service', value: 'In the Mobile Data section, select Add eSIM. No physical SIM needed - perfect for tourists using eSIM Japan travel plans.' },
    { key: 'Setup Mobile Services', value: 'Choose Use QR Code and prepare to scan the BazTel eSIM you received via email.' },
    { key: 'Open Photos', value: 'If your QR code was saved in your phone gallery, just open Photos and scan it directly to activate your eSIM Japan instantly.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to your Android phones Settings and tap on Network & Internet to manage your mobile services.' },
    { key: 'Choose SIMs or Mobile Network', value: 'Find the SIMs or Mobile Network section depending on your device. Tap Add SIM to begin.' },
    { key: 'Tap “Add eSIM”', value: 'Select Add eSIM or Use QR Code to start setting up your Japan eSIM plan.' },
    { key: 'Scan the QR Code', value: 'Use the camera or your gallery to scan the BazTel eSIM QR code. Your eSIM Japan travel plan will activate instantly, ready for use.' }
    ]
  },
  {
    name: "Ukraine",
    "howAndroid": "Setting up your Ukraine eSIM on Android is simple and fast. Whether you’re a tourist or buying from abroad, follow these steps after you buy eSIM online.",
    "howIphone": "Follow these steps to activate your Ukraine eSIM quickly—no physical SIM, no store visit.",
    "planNote": "Make sure your phone is unlocked and supports eSIM. Activation is 100% digital—no physical SIM required.",
    iphoneSteps: [{ key: 'Open settings', value: 'Go to your iPhone’s Settings and tap Cellular or Mobile Data to begin setting up your eSIM iPhone.' },
    { key: 'Go to Mobile Service', value: 'Tap Add eSIM to start installing your eSIM Ukraine. This is where your digital plan setup begins.' },
    { key: 'Setup Mobile Services', value: 'Choose Use QR Code and scan the eSIM sent via email when you buy eSIM online.' },
    { key: 'Open Photos', value: 'If the QR code is saved in your gallery, open the image and scan it. Your Ukraine eSIM activates instantly.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to your phone’s Settings and tap on Connections or Network & Internet, depending on your Android version.' },
    { key: 'Access SIM Manager', value: 'Scroll to SIM Manager or SIMs. This is where you’ll manage your mobile connections and add your eSIM Ukraine.' },
    { key: 'Tap Add eSIM', value: 'Tap Add eSIM to begin setup. This step works for most eSIM-compatible Android phones, offering a smooth alternative to eSIM iPhones.' },
    { key: 'Scan QR', value: 'Tap “Scan QR Code,” open the email you received, and your Ukraine eSIM activates instantly.' }
    ]
  },
  {
    name: "Argentina",
    "howAndroid": "Activating your BazTel eSIM on an Android device is simple. Just follow these four steps.",
    "howIphone": "Setting up your BazTel eSIM on an iPhone is quick and easy. Just follow these four simple steps.",
    "planNote": " All Baztel plans are prepaid with no hidden fees. Make sure your device supports eSIM before purchase.",
    iphoneSteps: [{ key: 'Purchase & Receive QR Code', value: 'After selecting your BazTel eSIM plan, you’ll receive a QR code instantly via your registered email.' },
    { key: 'Open settings', value: 'Go to your iPhone’s Settings > Cellular (or Mobile Data) and tap on “Add Cellular Plan.”' },
    { key: 'Scan the QR Code', value: 'Use your iPhone’s camera to scan the QR code you received. Follow the prompts to complete the installation.' },
    { key: 'Activate and Connect', value: 'Once the eSIM is added, select it as your default data line and turn on cellular data. Your BazTel eSIM is now active and ready to use.' }
    ],
    androidSteps: [{ key: 'Purchase & Receive QR Code', value: 'Once you choose your BazTel eSIM plan, you’ll receive a QR code in your registered email instantly.' },
    { key: 'Open Network settings', value: 'Go to Settings > Network & Internet > SIMs (or Mobile Network) and tap on “Add eSIM” or “Download SIM.”' },
    { key: 'Scan the QR Code', value: 'Use your device’s camera to scan the QR code you received. Confirm when prompted to install the eSIM.' },
    { key: 'Activate & Start Browsing', value: 'After installation, enable the new eSIM profile and turn on mobile data. Your BazTel eSIM is now ready for use.' }
    ]

  },
  {
    name: "Armenia",
    "howAndroid": "Getting started with BazTel eSIM on your Android device is just as simple. Here’s how.",
    "howIphone": "Setting up your BazTel eSIM on your iPhone is fast and effortless. Follow these four easy steps to get connected.",
    "planNote": " All Baztel plans are prepaid with no hidden fees. Make sure your device supports eSIM before purchase.",
    iphoneSteps: [{ key: 'Purchase & Receive QR Code', value: 'Once you choose your BazTel eSIM plan, a QR code will be instantly sent to your registered email address.' },
    { key: 'Open settings', value: 'Navigate to Settings > Cellular (or Mobile Data) on your iPhone, then tap Add Cellular Plan.' },
    { key: 'Scan the QR Code', value: 'Use your iPhone’s camera to scan the emailed QR code. Follow the on-screen instructions to add the eSIM.' },
    { key: 'Activate & connect', value: 'After the eSIM is installed, set it as your default data line and enable cellular data. You are now connected with BazTel!.' }
    ],
    androidSteps: [{ key: 'Purchase & Receive QR Code', value: 'Once you have selected your BazTel eSIM plan, you will receive a QR code immediately via the email linked to your purchase.' },
    { key: 'Open network settings', value: 'Go to Settings > Network & Internet > SIMs (or Mobile Network), then tap Add eSIM or Download SIM.' },
    { key: 'Scan the QR Code', value: 'Open your camera to scan the QR code you received and follow the instructions that appear to complete setup.' },
    { key: 'Activate & Start Browsing', value: 'Turn on the new eSIM profile and enable mobile data. Your BazTel eSIM is now activated and ready for use.' }
    ]
  },
  {
    name: "Austria",
    "planNote": " All Baztel plans are prepaid with no hidden fees. Make sure your device supports eSIM before purchase.",
    "howAndroid": "Setting up your BazTel eSIM on an Android device is quick and hassle-free. Follow these four simple steps to get started.",
    "howIphone": "Getting started with your BazTel eSIM is simple and quick. Just follow these four straightforward steps.",
    iphoneSteps: [{ key: 'Purchase & Receive QR Code', value: 'Select your preferred BazTel plan, and you’ll instantly receive a QR code via your registered email—ready for immediate setup.' },
    { key: 'Open settings', value: 'Go to your iPhone’s Settings, tap on Cellular or Mobile Data, and then choose Add Cellular Plan to begin the setup process.' },
    { key: 'Scan the QR Code', value: 'Use your iPhone’s camera to scan the QR code sent to your email. Just follow the prompts to complete the configuration of your eSIM iPhone.' },
    { key: 'Activate and Connect', value: 'Once added, designate the new eSIM as your primary data line and switch on cellular data. Your BazTel eSIM is now ready to use—stay connected wherever you go.' }
    ],
    androidSteps: [{ key: 'Purchase & Receive QR Code', value: 'After choosing your BazTel eSIM plan, a QR code will be immediately delivered to your registered email—ready for instant setup.' },
    { key: 'Open network settings', value: 'Head to Settings > Network & Internet > SIMs (or Mobile Network), and tap on Add eSIM or Download SIM to begin installation.' },
    { key: 'Scan the QR Code', value: 'Use your device’s camera to scan the QR code from your email. Follow the on-screen instructions to complete the setup—perfect for eSIM Samsung users and other compatible Android devices.' },
    { key: 'Activate & Start Browsing', value: 'Enable the newly installed eSIM profile and switch on mobile data. You’re now connected with BazTel and ready to browse seamlessly.' }
    ]

  },
  {
    name: "Chile",
    "howAndroid": "Installing BazTel eSIM on Android is quick and hassle-free. Follow these four simple steps to get started",
    "howIphone": "Setting up your BazTel eSIM on your iPhone is fast and straightforward. Just follow these four easy steps.",
    "planNote": " All Baztel plans are prepaid with no hidden fees. Make sure your device supports eSIM before purchase.",
    iphoneSteps: [{ key: 'Purchase & Receive QR Code', value: 'Choose your BazTel plan, and you’ll immediately get a QR code sent to your registered email for quick setup.' },
    { key: 'Open settings', value: 'Navigate to Settings on your iPhone, tap Cellular or Mobile Data, then select Add Cellular Plan to start.' },
    { key: 'Scan the QR Code', value: 'Use your iPhone’s camera to scan the QR code from your email and follow the on-screen instructions to complete the eSIM installation.' },
    { key: 'Activate and Connect', value: 'Set the new eSIM as your primary data line and turn on cellular data. Your BazTel eSIM is now active, keeping you connected wherever you go.' }
    ],
    androidSteps: [{ key: 'Purchase & Receive QR Code', value: 'Once you select your BazTel eSIM plan, you will receive a QR code instantly via email, ready for setup.' },
    { key: 'Open settings', value: 'Go to Settings > Network & Internet > SIMs (or Mobile Network), then tap Add eSIM or Download SIM to begin installation.' },
    { key: 'Scan the QR Code', value: 'Use your phone’s camera to scan the emailed QR code and follow the prompts to complete the setup—ideal for eSIM Samsung devices and other compatible Android phones.' },
    { key: 'Activate & Start Browsing', value: 'Enable the new eSIM profile and turn on mobile data. You’re all set to enjoy seamless connectivity with BazTel.' }
    ]
  },
  {
    name: "Singapore",
    "planNote": "The plan’s performance may change depending on where you are, what phone you’re using, and which network is available.",
    "howAndroid": "Setting up your Singapore eSIM plan on Android is quick and easy. Just follow these steps.",
    "howIphone": "Setting up your iPhone for eSIM is quick and easy. Just follow these four simple steps.",
    iphoneSteps: [{ key: 'Open settings', value: 'Go to your iPhone’s settings. This is where you’ll manage your mobile network and begin your Singapore eSIM setup.' },
    { key: 'Tap Mobile Service', value: 'Scroll down and select “Mobile Service” or “Cellular.” This is where your eSIM Singapore will be added.' },
    { key: 'Add eSIM', value: 'Tap on “Add eSIM” to begin the installation. If you’ve received a QR code for your Singapore eSIM plan, you are ready to scan.' },
    { key: 'Scan and Activate', value: 'Scan the QR code sent to your email. Your eSIM card Singapore will activate automatically once connected to the local network.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to your phone’s settings from the home screen.' },
    { key: 'Tap Connections', value: 'Select "Connections" to access mobile network settings.' },
    { key: 'Go to SIM Manager', value: 'Tap “SIM Manager” and choose “Add eSIM.” This is where your eSIM plan Singapore will be added.' },
    { key: 'Choose Setup Method', value: 'Scan the QR code you received or search manually. Your Singapore eSIM activates once connected to a network.' }
    ]
  },
  {
    name: "South Korea",
    "planNote": "Plan availability, speed, and performance may vary depending on your destination, device compatibility, and network conditions.",
    "howAndroid": "Follow these quick steps to install your Korea eSIM on any Android phone. No physical SIM, no delays — just scan, tap, and you’re connected.",
    "howIphone": "Set up your eSIM in just a few taps — no physical SIM, no delays, and full support for all iPhone models with eSIM.",
    iphoneSteps: [{ key: 'Open settings', value: 'Go to your iPhone’s Settings. This is where you’ll begin setting up your eSIM iPhone connection for South Korea.' },
    { key: 'Tap Mobile Service', value: 'Scroll to “Mobile Service” or “Cellular.” This is where you’ll manage your eSIM setup.' },
    { key: 'Select Add eSIM', value: 'You’ll see an option called “Add eSIM.” Tap on it to continue the process for your eSIM activation.' },
    { key: 'Scan and Connect', value: 'Scan the QR code you received from BazTel. Your eSIM will activate within minutes — no physical SIM needed.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to your phone’s Settings from the home screen or app drawer.' },
    { key: 'Tap on Connections', value: 'Scroll and tap on Connections. This is where your mobile network options are found.' },
    { key: 'Go to SIM Manager', value: 'Tap on SIM Manager and select the option to Add eSIM. This is where you’ll start your South Korea eSIM activation.' },
    { key: 'Choose Your Setup Method', value: 'You’ll see two options — scan the QR code sent by BazTel or search for available plans. Once scanned, your eSIM South Korea will activate automatically.' }
    ]
  },
  {
    name: "Sweden",
    "planNote": "Data plans are valid for the selected duration only. Make sure to check compatibility before purchase.",
    "howAndroid": "Setting up your BazTel eSIM on Android is quick and simple. Just follow the steps below.",
    "howIphone": "Follow these simple steps to set up your eSIM on iPhone without needing a physical SIM card.",
    iphoneSteps: [{ key: 'Open settings', value: 'Go to your iPhone’s Settings and tap on Mobile Services or Cellular.' },
    { key: 'Go to Mobile Service', value: 'Inside Mobile Services, tap Add eSIM to start the setup.' },
    { key: ' Setup Mobile Services', value: 'Choose the Use QR Code option when the setup screen appears.' },
    { key: 'Open Photos', value: 'Now open your Photos app and find the QR code image sent by BazTel. Scan it when prompted.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to your phone’s Settings and tap on Connections.' },
    { key: 'Select SIM Manager', value: 'Scroll down and open SIM Manager to manage your mobile networks.' },
    { key: 'Tap Add eSIM', value: 'Choose the option Add eSIM to begin setup.' },
    { key: 'Scan the QR Code', value: 'Select Scan QR code and point your camera at the BazTel eSIM code.' }
    ]
  },
  {
    name: "Sri Lanka",
    "planNote": "Actual availability, speed, or service experience may vary depending on your location, device compatibility, and local carrier conditions.",
    "howAndroid": "Setting up your BazTel eSIM on Android is quick and easy. Just follow these simple steps.",
    "howIphone": "Follow these quick steps to set up your BazTel eSIM Sri Lanka – no tech skills needed.",
    iphoneSteps: [{ key: 'Open settings', value: 'Unlock your iPhone and tap on the Settings app.' },
    { key: 'Tap on Mobile Service', value: 'Scroll down and select Mobile Service or Cellular, depending on your iOS version.' },
    { key: 'Add eSIM', value: 'Tap Add eSIM or Add Mobile Plan to begin the setup process.' },
    { key: 'Scan the QR Code', value: 'Use your camera to scan the BazTel QR code you received. That’s it — your eSIM Sri Lanka is now active.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to your phone"s settings from the home screen or app drawer.' },
    { key: 'Tap on Connections', value: 'Scroll down and tap on the “Connections” option to manage your mobile settings.' },
    { key: 'Go to SIM Manager', value: 'Inside Connections, tap on “SIM Manager” and select the option to add a new eSIM.' },
    { key: 'Scan QR Code or Search', value: 'Choose how you’d like to install your eSIM — either by scanning the QR code or searching for available plans.' }
    ]
  },

  {
    name: "Switzerland",
    "planNote": "Before you buy, just check that your phone works with eSIM and isn’t locked to any network. Setup is super easy—it’s all online and you don’t need a physical SIM card at all.",
    "howAndroid": "No need to search for a SIM card. With BazTel, your eSIM is ready in a few simple steps.",
    "howIphone": "Getting started with BazTel on your iPhone is quick and simple. Follow these steps to activate your eSIM iPhone plan in just a few taps.",
    iphoneSteps: [{ key: 'Open settings', value: 'On your iPhone, open the Settings app and scroll to find Mobile Services or Cellular.' },
    { key: 'Go to Mobile Service', value: 'Tap on Mobile Services and select the option that says Add eSIM or Add Mobile Plan.' },
    { key: 'Setup Mobile Services', value: 'On the setup screen, choose the Use QR Code option. This lets you add the BazTel eSIM by scanning the code.' },
    { key: 'Open Photos', value: 'Find the photo or image of the QR code you received from BazTel. Open it and hold your phone up to scan the code.' }
    ],
    androidSteps: [{ key: 'Open settings & tap on Connections', value: 'On your Android phone, go to Settings, select Connections or Network & Internet, depending on your device.' },
    { key: 'Go to SIM Manager', value: 'Now tap on SIM Manager. This is where you’ll manage mobile services.' },
    { key: 'Tap on Add eSIM', value: 'Find and tap the Add eSIM option.' },
    { key: 'Choose How to Add', value: 'You’ll get two options—Scan QR code or Search for eSIM. If BazTel has sent you a QR code, go ahead and scan it.' }
    ]

  }, {
    name: "Vietnam",
    "planNote": " Please make sure your phone supports eSIM and is unlocked before purchasing. Activation is quick and entirely digital—no physical SIM card required.",
    "howAndroid": "Setting up your Vietnam eSIM on Android is easy and 100% digital—no SIM swapping, no delays.",
    "howIphone": "Setting up your Vietnam eSIM on an iPhone is simple—no physical SIM, no store visit, just quick activation.",
    iphoneSteps: [{ key: 'Open settings', value: 'Go to your iPhone’s Settings and tap Mobile Data or Cellular.' },
    { key: 'Go to Mobile Service', value: 'Tap on Add eSIM under Mobile Data to begin setting up your mua eSIM online profile.' },
    { key: 'Setup Mobile Services', value: 'Select Use QR Code and scan the eSIM Vietnam QR BazTel sent via email after purchase.' },
    { key: 'Open Photos', value: 'If the QR is saved in your Photos, just open and scan it directly. Your eSIM for iPhone will activate in seconds.' }
    ],
    androidSteps: [{ key: 'Open settings', value: 'Go to your phone’s Settings and tap Connections or Network & Internet, depending on your device model.' },
    { key: 'Open SIM Manager', value: 'Scroll to SIM Manager or Mobile Network Settings. Tap Add eSIM to start your mua eSIM online setup.' },
    { key: 'Choose Scan QR Code', value: 'Select Scan QR Code. Then, open your email and scan the Vietnam eSIM QR sent by BazTel.' },
    { key: "You're Connected", value: 'Your eSIM for Android will activate instantly. It’s perfect for travel, and also works on supported eSIM iPhone and Apple Watch eSIM devices.' }
    ]
  }
]
export {
  chunkArray, androidIphoneSteps , iphoneImages, androidImages
};
export type { PackageModalProps, Country, Plan, Operator, TopUps, LocationNetwork };
