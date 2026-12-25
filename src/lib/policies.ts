/*
 * Website policies, supplied by UzoMuta STEM. Edit the text here and every policy page updates.
 * Have these reviewed by a lawyer before launch.
 */
export type PolicyItem = { p: string } | { ul: string[] };
export type PolicySection = { h: string; items: PolicyItem[] };
export type Policy = {
  slug: "rules" | "waiver" | "privacy" | "terms" | "refunds";
  title: string;
  intro: PolicyItem[];
  sections: PolicySection[];
};

export const policies: Policy[] = [
  {
    "slug": "rules",
    "title": "Rules and Regulations",
    "intro": [
      {
        "p": "At UzoMuta STEM, we are committed to providing a safe, inclusive, engaging and supportive learning environment where every child can explore, discover, create and innovate."
      }
    ],
    "sections": [
      {
        "h": "1.1 Participant Conduct",
        "items": [
          {
            "ul": [
              "Participants must treat instructors, fellow participants, equipment and facilities with respect.",
              "Bullying, discrimination, harassment, inappropriate language and aggressive behavior will not be tolerated.",
              "Participants are encouraged to collaborate, share ideas and respect different perspectives."
            ]
          }
        ]
      },
      {
        "h": "1.2 Safety and Supervision",
        "items": [
          {
            "ul": [
              "Participants must follow all instructions provided by instructors.",
              "Scientific materials, robotics equipment, electrical components and engineering tools must only be used as directed.",
              "Participants must not leave designated activity areas without permission.",
              "Parents or guardians must disclose relevant allergies, medical conditions and accommodation needs before participation."
            ]
          }
        ]
      },
      {
        "h": "1.3 Attendance and Pickup",
        "items": [
          {
            "ul": [
              "Participants should arrive on time for scheduled activities.",
              "Parents or guardians must ensure timely pickup at the end of each session.",
              "Children will only be released to authorized individuals in accordance with applicable program procedures."
            ]
          }
        ]
      },
      {
        "h": "1.4 Personal Belongings",
        "items": [
          {
            "p": "UzoMuta STEM encourages participants to leave unnecessary valuables at home. Participants are responsible for their personal belongings."
          }
        ]
      },
      {
        "h": "1.5 Behavioral Management",
        "items": [
          {
            "p": "UzoMuta STEM reserves the right to suspend or discontinue participation where a participant’s behavior presents a significant safety concern or repeatedly disrupts the learning environment. Reasonable efforts will be made to communicate with parents or guardians and address concerns before dismissal, where appropriate."
          }
        ]
      },
      {
        "h": "1.6 Inclusion and Accessibility",
        "items": [
          {
            "p": "UzoMuta STEM welcomes children from diverse backgrounds, abilities and learning experiences. We encourage families to communicate individual needs so that reasonable accommodations can be explored."
          }
        ]
      }
    ]
  },
  {
    "slug": "waiver",
    "title": "Release and Waiver",
    "intro": [
      {
        "p": "Participation in UzoMuta STEM programs may involve hands-on scientific experiments, robotics, engineering design, physical activities, food-based experiments and the use of educational tools and materials."
      }
    ],
    "sections": [
      {
        "h": "2.1 Acknowledgment of Risk",
        "items": [
          {
            "p": "The parent or legal guardian acknowledges that participation in these activities may involve inherent risks, including minor injuries, accidental exposure to materials, allergic reactions and other unforeseen incidents."
          },
          {
            "p": "UzoMuta STEM takes reasonable precautions to minimize these risks and maintain a safe learning environment."
          }
        ]
      },
      {
        "h": "2.2 Consent to Participate",
        "items": [
          {
            "p": "By completing the applicable consent and registration process, the parent or legal guardian authorizes their child to participate in the scheduled educational activities."
          }
        ]
      },
      {
        "h": "2.3 Medical Information and Emergency Care",
        "items": [
          {
            "p": "Parents or guardians are responsible for providing accurate and relevant medical information, including allergies, medical conditions and emergency contact details."
          },
          {
            "p": "In the event of an emergency, UzoMuta STEM may contact emergency medical services and take reasonable steps to protect the participant’s health and safety when a parent or guardian cannot be reached immediately."
          }
        ]
      },
      {
        "h": "2.4 Release of Liability",
        "items": [
          {
            "p": "To the extent permitted by applicable law, the parent or legal guardian agrees to release UzoMuta STEM, its employees, instructors, representatives and volunteers from claims arising solely from the inherent risks associated with participation."
          },
          {
            "p": "Nothing in this waiver is intended to waive rights or liabilities that cannot lawfully be waived."
          }
        ]
      },
      {
        "h": "2.5 Photography and Media Consent",
        "items": [
          {
            "p": "Photographs and videos may be taken during programs for educational, promotional and marketing purposes only where appropriate parental or guardian consent has been obtained."
          },
          {
            "p": "Media consent is optional and is not a condition of participation."
          }
        ]
      },
      {
        "h": "2.6 Acknowledgment",
        "items": [
          {
            "p": "By signing the applicable consent and waiver form, the parent or legal guardian acknowledges that they have read and understood the terms of participation."
          }
        ]
      }
    ]
  },
  {
    "slug": "privacy",
    "title": "Privacy Policy",
    "intro": [
      {
        "p": "UzoMuta STEM respects the privacy of participants, parents, guardians and website visitors. We are committed to protecting personal information and handling it responsibly."
      }
    ],
    "sections": [
      {
        "h": "3.1 Information We Collect",
        "items": [
          {
            "p": "Depending on the services provided, we may collect:"
          },
          {
            "ul": [
              "Parent or guardian names and contact information.",
              "Participant names, ages and grade levels.",
              "Emergency contact information.",
              "Relevant medical, allergy and accommodation information.",
              "Registration and payment-related information.",
              "Website usage information.",
              "Photographs and videos where consent has been provided."
            ]
          }
        ]
      },
      {
        "h": "3.2 How We Use Information",
        "items": [
          {
            "p": "Personal information may be used to:"
          },
          {
            "ul": [
              "Process registrations and payments.",
              "Organize and deliver educational programs.",
              "Communicate program updates and schedules.",
              "Support participant safety and individual learning needs.",
              "Respond to inquiries and feedback.",
              "Improve our programs and services.",
              "Send promotional communications where permission has been provided."
            ]
          }
        ]
      },
      {
        "h": "3.3 Children’s Privacy",
        "items": [
          {
            "p": "Our website registration and inquiry services are intended for parents, guardians and other authorized adults."
          },
          {
            "p": "We do not knowingly collect personal information directly online from children under the age of 13 without obtaining parental consent as required by applicable law."
          }
        ]
      },
      {
        "h": "3.4 Information Sharing",
        "items": [
          {
            "p": "UzoMuta STEM does not sell personal information."
          },
          {
            "p": "Information may be shared when reasonably necessary with authorized instructors, community partners, registration platforms, payment processors, emergency responders or service providers supporting program operations, or when required by law."
          }
        ]
      },
      {
        "h": "3.5 Data Security and Retention",
        "items": [
          {
            "p": "We take reasonable administrative, technical and physical measures to protect personal information against unauthorized access, misuse, loss or disclosure."
          },
          {
            "p": "Information is retained only as reasonably necessary for operational, safety, legal and administrative purposes."
          }
        ]
      },
      {
        "h": "3.6 Photography and Media",
        "items": [
          {
            "p": "Identifiable photographs and videos of children will not be used for public promotional purposes without appropriate parental or guardian consent."
          }
        ]
      },
      {
        "h": "3.7 Cookies and Website Analytics",
        "items": [
          {
            "p": "Our website may use cookies and analytics technologies to improve functionality, understand website usage and enhance the visitor experience."
          },
          {
            "p": "Visitors may manage cookie preferences through their browser settings or available website controls."
          }
        ]
      },
      {
        "h": "3.8 Third-Party Websites",
        "items": [
          {
            "p": "Our website may contain links to external registration platforms, community partners and other websites. These organizations may maintain their own privacy policies and practices."
          }
        ]
      },
      {
        "h": "3.9 Your Privacy Rights",
        "items": [
          {
            "p": "Parents, guardians and website users may contact us to request access to, correction of or deletion of personal information, subject to applicable legal and operational requirements."
          }
        ]
      },
      {
        "h": "3.10 Contact Information",
        "items": [
          {
            "p": "For privacy-related questions or concerns, please contact:"
          },
          {
            "p": "Email: admin@uzomuta.com"
          }
        ]
      }
    ]
  },
  {
    "slug": "terms",
    "title": "Terms and Conditions",
    "intro": [
      {
        "p": "These Terms and Conditions govern the use of the UzoMuta STEM website and participation in our educational programs and services."
      }
    ],
    "sections": [
      {
        "h": "4.1 Program Registration",
        "items": [
          {
            "p": "Registration is subject to availability, eligibility requirements and applicable payment terms."
          },
          {
            "p": "A participant’s place is confirmed upon successful completion of the applicable registration process and payment requirements."
          }
        ]
      },
      {
        "h": "4.2 Program Eligibility",
        "items": [
          {
            "p": "Participants must meet the age or grade-level requirements specified for each program unless otherwise approved by UzoMuta STEM."
          }
        ]
      },
      {
        "h": "4.3 Fees and Payments",
        "items": [
          {
            "p": "Program fees must be paid in accordance with the published registration requirements. Fees may vary depending on program duration, location, materials, format and community partnerships."
          }
        ]
      },
      {
        "h": "4.4 Program Modifications",
        "items": [
          {
            "p": "UzoMuta STEM reserves the right to make reasonable changes to program schedules, instructors, locations, activities and curriculum due to operational, educational or safety considerations."
          },
          {
            "p": "Families will be notified of significant changes."
          }
        ]
      },
      {
        "h": "4.5 Intellectual Property",
        "items": [
          {
            "p": "UzoMuta STEM’s original curriculum, instructional materials, educational resources, branding, website content and program designs are protected by applicable intellectual property laws."
          },
          {
            "p": "These materials may not be reproduced, distributed, sold or used commercially without prior written authorization."
          }
        ]
      },
      {
        "h": "4.6 Educational Outcomes",
        "items": [
          {
            "p": "Our programs are designed to develop scientific understanding, creativity, critical thinking, confidence, collaboration and problem-solving skills."
          },
          {
            "p": "Individual learning outcomes may vary, and UzoMuta STEM does not guarantee specific academic results."
          }
        ]
      },
      {
        "h": "4.7 Third-Party Partnerships",
        "items": [
          {
            "p": "Certain programs may be delivered in collaboration with schools, recreation departments, community education organizations and other partners."
          },
          {
            "p": "Programs administered through these organizations may be subject to additional registration requirements, facility rules, payment terms and cancellation policies."
          }
        ]
      },
      {
        "h": "4.8 Website Use",
        "items": [
          {
            "p": "Users agree not to misuse the website, submit fraudulent information, interfere with website functionality or engage in unauthorized use of website content."
          }
        ]
      },
      {
        "h": "4.9 Governing Law",
        "items": [
          {
            "p": "These terms are governed by applicable laws in the jurisdiction in which the relevant program or service is provided."
          }
        ]
      },
      {
        "h": "4.10 Policy Updates",
        "items": [
          {
            "p": "UzoMuta STEM reserves the right to update these Terms and Conditions. Material changes will be communicated where appropriate."
          }
        ]
      },
      {
        "h": "4.11 Contact Information",
        "items": [
          {
            "p": "For questions regarding these terms, please contact admin@uzomuta.com."
          }
        ]
      }
    ]
  },
  {
    "slug": "refunds",
    "title": "Cancellation and Refund Policy",
    "intro": [
      {
        "p": "UzoMuta STEM understands that family schedules and circumstances may change. Our cancellation and refund policy is designed to balance flexibility for families with the resources, staffing and preparation required to deliver high-quality educational programs."
      }
    ],
    "sections": [
      {
        "h": "5.1 Participant Cancellations",
        "items": [
          {
            "p": "For programs registered directly through UzoMuta STEM:"
          },
          {
            "ul": [
              "14 or more calendar days before the program begins: 100% refund.",
              "7–13 calendar days before the program begins: 50% refund.",
              "Fewer than 7 calendar days before the program begins: No refund.",
              "After the program begins: No refund for voluntary withdrawal or missed sessions, except where required by law or otherwise approved."
            ]
          }
        ]
      },
      {
        "h": "5.2 Missed Sessions",
        "items": [
          {
            "p": "Refunds or credits will generally not be issued for individual sessions missed due to personal commitments, vacations, illness or scheduling conflicts."
          }
        ]
      },
      {
        "h": "5.3 Medical or Exceptional Circumstances",
        "items": [
          {
            "p": "Requests related to medical emergencies, serious illness or exceptional family circumstances may be reviewed on a case-by-case basis."
          },
          {
            "p": "A partial refund, program credit or transfer may be offered where appropriate."
          }
        ]
      },
      {
        "h": "5.4 Cancellation by UzoMuta STEM",
        "items": [
          {
            "p": "If UzoMuta STEM cancels an entire program due to insufficient enrollment, instructor availability or other operational circumstances, participants will receive a full refund."
          },
          {
            "p": "If individual sessions are canceled and cannot be rescheduled, participants will receive a proportionate refund or may choose an available program credit."
          }
        ]
      },
      {
        "h": "5.5 Weather and Emergency Closures",
        "items": [
          {
            "p": "Programs may be postponed or canceled due to severe weather, facility closures, public safety concerns or other circumstances beyond our control."
          },
          {
            "p": "Where possible, UzoMuta STEM will arrange a makeup session. If a makeup session cannot be provided, an appropriate refund or credit will be offered."
          }
        ]
      },
      {
        "h": "5.6 Program Transfers",
        "items": [
          {
            "p": "Requests to transfer registration to another UzoMuta STEM program may be considered, subject to availability, eligibility and any applicable difference in program fees."
          }
        ]
      },
      {
        "h": "5.7 Third-Party Registrations",
        "items": [
          {
            "p": "Programs registered through recreation departments, schools, community education organizations or other third-party partners are subject to the cancellation and refund policies of the organization administering the registration."
          }
        ]
      },
      {
        "h": "5.8 Refund Processing",
        "items": [
          {
            "p": "Approved refunds for direct registrations will generally be processed within 7–10 business days using the original payment method. Additional processing time may be required by financial institutions."
          }
        ]
      },
      {
        "h": "5.9 Cancellation Requests",
        "items": [
          {
            "p": "All cancellation, refund and transfer requests for direct registrations must be submitted in writing to:"
          },
          {
            "p": "Email: admin@uzomuta.com"
          }
        ]
      }
    ]
  }
];
