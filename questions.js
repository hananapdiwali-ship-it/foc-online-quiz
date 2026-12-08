const QUIZ_DATA = {
  "title": "Fundamentals of Computer — Online Quiz",
  "chapters": [
    {
      "name": "Chapter 1: Introducing Today's Technologies",
      "questions": [
        [
          "mcq",
          "A laptop is also known as a(n) ____ computer.",
          [
            "Desktop",
            "Notebook",
            "Server",
            "All-in-one"
          ],
          1,
          "A laptop is also called a notebook computer."
        ],
        [
          "mcq",
          "Which device houses the screen and system unit in the same case?",
          [
            "Tablet",
            "Server",
            "All-in-one",
            "Game console"
          ],
          2,
          "An all-in-one combines the screen and system unit in one case."
        ],
        [
          "mcq",
          "Which of these is an input device?",
          [
            "Printer",
            "Speaker",
            "Scanner",
            "Display"
          ],
          2,
          "A scanner sends printed text and images into the computer."
        ],
        [
          "mcq",
          "Which output device can print solid objects such as toys and parts?",
          [
            "3-D printer",
            "Scanner",
            "Webcam",
            "Touchpad"
          ],
          0,
          "A 3-D printer creates physical solid objects."
        ],
        [
          "mcq",
          "Which storage device has no moving parts and typically uses flash memory?",
          [
            "Hard disk",
            "Optical disc",
            "Solid-state drive",
            "Magnetic tape"
          ],
          2,
          "An SSD uses flash memory and has no moving mechanical parts."
        ],
        [
          "mcq",
          "A computer that delivers requested webpages to your computer is a(n):",
          [
            "Web server",
            "Browser",
            "Search engine",
            "Hot spot"
          ],
          0,
          "A web server delivers webpages when requested."
        ],
        [
          "mcq",
          "Software that finds websites and other information related to a topic is a(n):",
          [
            "Browser",
            "Search engine",
            "Operating system",
            "Web server"
          ],
          1,
          "A search engine finds information related to a topic."
        ],
        [
          "mcq",
          "Which term describes discarded computers and mobile devices?",
          [
            "Malware",
            "E-waste",
            "Spyware",
            "Shareware"
          ],
          1,
          "Discarded electronic devices are called e-waste."
        ],
        [
          "mcq",
          "Which set of programs coordinates all activities among computer hardware?",
          [
            "Application",
            "Operating system",
            "Browser",
            "Web app"
          ],
          1,
          "The operating system coordinates hardware activities."
        ],
        [
          "mcq",
          "An engineer who needs a very powerful computer is a(n):",
          [
            "Home user",
            "Mobile user",
            "Power user",
            "SOHO user"
          ],
          2,
          "A power user needs a powerful computer for demanding tasks."
        ],
        [
          "tf",
          "A computer accepts data, processes it and produces information.",
          true,
          "This describes the basic information-processing cycle."
        ],
        [
          "tf",
          "A tablet is a type of server.",
          false,
          "A tablet is a mobile computing device, not a server."
        ],
        [
          "tf",
          "Information is a collection of unprocessed items.",
          false,
          "Unprocessed items are data; processed, meaningful data is information."
        ],
        [
          "tf",
          "A scanner converts printed text and images into a form the computer can process.",
          true,
          "A scanner digitizes printed material."
        ],
        [
          "tf",
          "Memory stores data permanently after the computer is turned off.",
          false,
          "Memory is generally temporary; storage keeps data when power is off."
        ],
        [
          "tf",
          "The web and the Internet are the same thing.",
          false,
          "The web is a service that operates over the Internet."
        ],
        [
          "tf",
          "Malware acts without a user's knowledge.",
          true,
          "Malware can operate without the user's knowledge or consent."
        ],
        [
          "tf",
          "Software is also called a program.",
          true,
          "Software consists of programs and related instructions."
        ],
        [
          "tf",
          "Bluetooth is a long-range wireless technology.",
          false,
          "Bluetooth is a short-range wireless technology."
        ],
        [
          "tf",
          "A hot spot provides Internet connections to mobile computers and devices.",
          true,
          "A hot spot provides wireless Internet access."
        ]
      ]
    },
    {
      "name": "Chapter 2: Connecting and Communicating Online",
      "questions": [
        [
          "mcq",
          "The Internet originated as ____ in 1969.",
          [
            "Ethernet",
            "ARPANET",
            "The web",
            "Wi-Fi"
          ],
          1,
          "The Internet began as ARPANET in 1969."
        ],
        [
          "mcq",
          "Which is a wireless Internet connection?",
          [
            "DSL",
            "Cable Internet",
            "FTTP",
            "Satellite Internet service"
          ],
          3,
          "Satellite Internet is wireless; the other listed broadband options use wired infrastructure."
        ],
        [
          "mcq",
          "The amount of data that travels over a network is called:",
          [
            "Traffic",
            "Bandwidth",
            "Broadband",
            "A host"
          ],
          1,
          "Bandwidth describes the amount of data that can travel over a network in a given time."
        ],
        [
          "mcq",
          "Which is the top-level domain in www.simad.edu?",
          [
            ".www",
            "simad",
            ".edu",
            "http"
          ],
          2,
          "The top-level domain is the final domain portion, .edu."
        ],
        [
          "mcq",
          "Which server translates a domain name into an IP address?",
          [
            "Web server",
            "FTP server",
            "DNS server",
            "Mail server"
          ],
          2,
          "A DNS server resolves domain names to IP addresses."
        ],
        [
          "mcq",
          "The first page a website displays is the:",
          [
            "Home page",
            "Web feed",
            "Portal",
            "Plug-in"
          ],
          0,
          "The home page is the first or main page of a website."
        ],
        [
          "mcq",
          "A unique address of a webpage is called a(n):",
          [
            "IP address",
            "URL",
            "TLD",
            "ISP"
          ],
          1,
          "A URL identifies the address of a webpage or other web resource."
        ],
        [
          "mcq",
          "A collaborative website that lets users add to and modify content is a:",
          [
            "Blog",
            "Portal",
            "Wiki",
            "Search engine"
          ],
          2,
          "A wiki allows users to add and modify shared content."
        ],
        [
          "mcq",
          "Which of these is a graphic file format?",
          [
            "MP3",
            "JPEG",
            "FTP",
            "VoIP"
          ],
          1,
          "JPEG is an image/graphic file format."
        ],
        [
          "mcq",
          "Which Internet standard permits uploading and downloading files?",
          [
            "FTP",
            "VoIP",
            "DNS",
            "HTTP"
          ],
          0,
          "FTP is used to transfer files."
        ],
        [
          "tf",
          "ARPANET was designed to function even if part of the network were destroyed.",
          true,
          "The design aimed for communication to continue despite parts of the network failing."
        ],
        [
          "tf",
          "DSL provides Internet access through the cable television network.",
          false,
          "Cable Internet uses the cable television network; DSL uses telephone lines."
        ],
        [
          "tf",
          "An ISP may provide Internet access free or for a fee.",
          true,
          "Internet service providers may offer free or paid access."
        ],
        [
          "tf",
          "A domain name is a sequence of numbers.",
          false,
          "An IP address is numeric; a domain name is a text-based name."
        ],
        [
          "tf",
          "A website is a collection of related webpages.",
          true,
          "Related webpages are grouped together as a website."
        ],
        [
          "tf",
          "A subject directory classifies webpages into categories.",
          true,
          "Subject directories organize webpages by topic or category."
        ],
        [
          "tf",
          "Web publishing ends once the website is created.",
          false,
          "Publishing includes ongoing maintenance and updating after creation."
        ],
        [
          "tf",
          "Animation is created by displaying a series of still images in sequence.",
          true,
          "Rapidly displaying still images creates the appearance of motion."
        ],
        [
          "tf",
          "A plug-in reduces the capabilities of a browser.",
          false,
          "A plug-in adds capabilities or features to a browser."
        ],
        [
          "tf",
          "VoIP lets users speak to others over the Internet.",
          true,
          "Voice over Internet Protocol carries voice communication over the Internet."
        ]
      ]
    },
    {
      "name": "Chapter 3: Computers and Mobile Devices",
      "questions": [
        [
          "mcq",
          "A portable PC designed to be carried easily is a(n):",
          [
            "Mobile computer",
            "Mainframe",
            "Terminal",
            "Server"
          ],
          0,
          "A mobile computer is designed to be portable."
        ],
        [
          "mcq",
          "Which is NOT a type of server?",
          [
            "Rack",
            "Blade",
            "Tower",
            "Slate"
          ],
          3,
          "Rack, blade and tower are server form factors; slate is not a server type."
        ],
        [
          "mcq",
          "Sharing or pooling servers and storage devices is called:",
          [
            "Streaming",
            "Virtualization",
            "Tethering",
            "Pairing"
          ],
          1,
          "Virtualization allows computing resources to be shared or pooled."
        ],
        [
          "mcq",
          "A terminal that records purchases and updates inventory is a(n):",
          [
            "ATM",
            "POS terminal",
            "Kiosk",
            "Thin client"
          ],
          1,
          "A point-of-sale terminal records purchases and updates inventory."
        ],
        [
          "mcq",
          "The fastest, most powerful and most expensive computer is a:",
          [
            "Mainframe",
            "Server farm",
            "Supercomputer",
            "Workstation"
          ],
          2,
          "A supercomputer is designed for extremely demanding processing."
        ],
        [
          "mcq",
          "Which service sends short text messages?",
          [
            "MMS",
            "SMS",
            "NFC",
            "VoIP"
          ],
          1,
          "SMS is the short-message service."
        ],
        [
          "mcq",
          "The smallest element in an electronic image is a:",
          [
            "Pixel",
            "Port",
            "Jack",
            "Byte"
          ],
          0,
          "A pixel is the smallest element of a digital image."
        ],
        [
          "mcq",
          "Which wireless technology is used for tap-to-pay at very short range?",
          [
            "Wi-Fi",
            "Bluetooth",
            "NFC",
            "Cellular radio"
          ],
          2,
          "NFC supports very short-range contactless communication."
        ],
        [
          "mcq",
          "When electrical power drops below normal levels, it is called:",
          [
            "Overvoltage",
            "A spike",
            "Undervoltage",
            "A surge"
          ],
          2,
          "Undervoltage means voltage falls below its normal level."
        ],
        [
          "mcq",
          "Which condition affects eyesight from technology use?",
          [
            "RSI",
            "CVS",
            "UPS",
            "CCD"
          ],
          1,
          "Computer vision syndrome (CVS) is associated with digital screen use."
        ],
        [
          "tf",
          "A personal computer is intended to be used by one person at a time.",
          true,
          "A personal computer is designed for individual use."
        ],
        [
          "tf",
          "A desktop is designed to be carried from place to place.",
          false,
          "A desktop is generally designed to remain in one place."
        ],
        [
          "tf",
          "A server farm is a network of several servers in a single location.",
          true,
          "A server farm groups multiple servers in one location."
        ],
        [
          "tf",
          "A thin client has more capabilities than a desktop.",
          false,
          "A thin client relies on a server and has fewer local capabilities."
        ],
        [
          "tf",
          "Cloud computing provides resources and services through the Internet.",
          true,
          "Cloud services are delivered over the Internet."
        ],
        [
          "tf",
          "MMS is used only for plain text messages.",
          false,
          "MMS can carry multimedia such as pictures, audio and video."
        ],
        [
          "tf",
          "An embedded computer functions as a component in a larger product.",
          true,
          "Embedded computers are built into larger devices or products."
        ],
        [
          "tf",
          "A connector joins a cable to a port.",
          true,
          "A connector is the cable end that plugs into a port."
        ],
        [
          "tf",
          "A surge protector provides power during a power outage.",
          false,
          "A UPS provides backup power; a surge protector guards against voltage surges."
        ],
        [
          "tf",
          "RSI is an injury of the muscles, nerves, tendons, ligaments and joints.",
          true,
          "RSI refers to repetitive strain injuries affecting these body structures."
        ]
      ]
    },
    {
      "name": "Chapter 4: Programs and Apps",
      "questions": [
        [
          "mcq",
          "Copyrighted software distributed free for a trial period is:",
          [
            "Freeware",
            "Shareware",
            "Public-domain software",
            "Custom software"
          ],
          1,
          "Shareware is copyrighted software distributed for a trial period."
        ],
        [
          "mcq",
          "Software whose code is available to the public for use and modification is:",
          [
            "Retail software",
            "Open source software",
            "Adware",
            "A web app"
          ],
          1,
          "Open-source software makes its source code available for use and modification."
        ],
        [
          "mcq",
          "Which software organizes data in rows and columns and performs calculations?",
          [
            "Word processing",
            "Presentation",
            "Spreadsheet",
            "Database"
          ],
          2,
          "Spreadsheet software organizes data in rows and columns and performs calculations."
        ],
        [
          "mcq",
          "A collection of related applications sold together as a unit is a:",
          [
            "Software suite",
            "Database",
            "Portal",
            "Utility"
          ],
          0,
          "A software suite bundles related applications."
        ],
        [
          "mcq",
          "Which software plans, schedules and tracks a project's resources and costs?",
          [
            "Accounting",
            "Project management",
            "Legal",
            "Tax preparation"
          ],
          1,
          "Project-management software plans and tracks project resources and costs."
        ],
        [
          "mcq",
          "Engineers and architects use which software to create designs?",
          [
            "CAD",
            "Disc burning",
            "Note taking",
            "Media player"
          ],
          0,
          "CAD means computer-aided design."
        ],
        [
          "mcq",
          "Which security tool protects a computer from unauthorized intrusions?",
          [
            "Media player",
            "Personal firewall",
            "Screen saver",
            "Uninstaller"
          ],
          1,
          "A personal firewall helps block unauthorized network access."
        ],
        [
          "mcq",
          "A program that displays online advertisements in banners or pop-up windows is:",
          [
            "Spyware",
            "Adware",
            "A virus",
            "A worm"
          ],
          1,
          "Adware displays advertisements."
        ],
        [
          "mcq",
          "Which tool removes a program and its entries in the system files?",
          [
            "Disk cleanup",
            "Uninstaller",
            "File manager",
            "Image viewer"
          ],
          1,
          "An uninstaller removes a program and related system entries."
        ],
        [
          "mcq",
          "Which tool shrinks the size of files?",
          [
            "File compression tool",
            "Disk defragmenter",
            "Search tool",
            "Restore tool"
          ],
          0,
          "File compression reduces file size."
        ],
        [
          "tf",
          "An operating system coordinates all activities among computer hardware.",
          true,
          "The operating system manages and coordinates hardware activities."
        ],
        [
          "tf",
          "Freeware must be paid for after a trial period.",
          false,
          "Freeware is available at no cost; shareware is typically trial-based."
        ],
        [
          "tf",
          "A major advantage of word processing software is that users can change their written words easily.",
          true,
          "Word processors make editing text easy."
        ],
        [
          "tf",
          "Presentation software is mainly used to perform calculations.",
          false,
          "Spreadsheet software is used for calculations; presentation software creates visual presentations."
        ],
        [
          "tf",
          "Database software allows users to create, access and manage a database.",
          true,
          "Database software supports creating, accessing and managing databases."
        ],
        [
          "tf",
          "Desktop publishing software is used to edit audio recordings.",
          false,
          "Desktop publishing creates page layouts and publications; audio editing uses audio software."
        ],
        [
          "tf",
          "An antivirus program identifies and removes viruses from memory, storage media and incoming files.",
          true,
          "Antivirus software detects and removes malicious programs."
        ],
        [
          "tf",
          "Spyware collects user information only with the user's permission.",
          false,
          "Spyware can collect information without the user's knowledge or permission."
        ],
        [
          "tf",
          "A disk cleanup tool searches for and removes unnecessary files.",
          true,
          "Disk cleanup removes unnecessary files to free space."
        ],
        [
          "tf",
          "A restore tool returns backed up files to their original form.",
          true,
          "A restore tool recovers files from a backup."
        ]
      ]
    }
  ]
};
