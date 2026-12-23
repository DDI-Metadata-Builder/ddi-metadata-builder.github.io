/* Generated from profiles/element-guide.json and the local examples. */
window.DdiProfileGuide = {
  "DOC01": {
    "description": "The name of the metadata document or codebook itself.",
    "use": "Distinguishes the documentation from the study it describes.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<titl>Metadata record for ANES 2004 Time Series Study</titl>",
        "shortened": false
      },
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<titl>Replication Data for: &quot;Supply Chain Trade and International Armed Conflict: A Theoretical Explanation of Cold Politics and Hot Economics&quot;</titl>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<titl>Codebook for an IPUMS USA Data Extract</titl>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<titl xml:lang=\"FR\">Cohorte blessures scolaires en fonction du genre</titl>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<titl xml:lang=\"en\">DDI study level documentation for study ZA10100 GLES Cross-Section 2025, Post-Election</titl>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC02": {
    "description": "An additional or more specific title for the metadata document.",
    "use": "Adds context when the main document title is too broad.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<subTitl>DDI 2.5 metadata describing the extract file &#x27;usa_00003.dat&#x27;</subTitl>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC03": {
    "description": "An identifier assigned to the metadata document, optionally with its issuing agency.",
    "use": "Helps catalogues identify a particular documentation record.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<IDNo agency=\"ICPSR\">4245</IDNo>",
        "shortened": false
      },
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<IDNo agency=\"DOI\">doi:10.7910/DVN/AYOHE0</IDNo>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<IDNo>ddi2-bd1c9a70-3976-013a-48a1-0242c0a82007-usa_00003.dat-usa.ipums.org</IDNo>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<IDNo>PEF4194</IDNo>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC04": {
    "description": "The person or organisation responsible for writing the metadata document.",
    "use": "Makes the documentation's authorship and responsibility visible.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<AuthEnty affiliation=\"University of Minnesota\">IPUMS</AuthEnty>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<AuthEnty affiliation=\"ITMO Santé Publique, Aviesan\">Portail Épidémiologie-France</AuthEnty>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<AuthEnty xml:lang=\"en\" affiliation=\"GESIS\">GESIS - Leibniz Institute for the Social Sciences</AuthEnty>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC05": {
    "description": "The organisation or person who produced the metadata document.",
    "use": "Records who prepared or published the documentation.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<producer>Inter-university Consortium for Political and Social Research</producer>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<producer affiliation=\"University of Minnesota\">IPUMS</producer>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<producer affiliation=\"ITMO Santé Publique, Aviesan\">Portail Épidémiologie-France | Health Databases</producer>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC06": {
    "description": "When the metadata document was produced; its date attribute can carry a structured date.",
    "use": "Helps establish the age of the documentation.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<prodDate date=\"2026-12-09\">December 9, 2026</prodDate>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<prodDate date=\"2016-05-31\">31/05/2016</prodDate>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC07": {
    "description": "The place where the metadata document was produced.",
    "use": "Adds publication context to a documentary citation.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<prodPlac>IPUMS, 50 Willey Hall, 225 - 19th Avenue South, Minneapolis, MN 55455</prodPlac>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<prodPlac>https://epidemiologie-france.aviesan.fr/</prodPlac>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC08": {
    "description": "The person or organisation distributing the metadata document.",
    "use": "Shows where the codebook or metadata can be obtained.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<distrbtr>Harvard Dataverse</distrbtr>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<distrbtr>Portail Épidémiologie-France</distrbtr>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC09": {
    "description": "When the metadata document was made available.",
    "use": "Helps users identify the date of the available documentation.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<distDate>2026-12-04</distDate>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<distDate>22/07/2014</distDate>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC10": {
    "description": "A contact for questions about distribution of the metadata document.",
    "use": "Gives users a route for requesting documentation or help.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<contact affiliation=\"University of Minnesota\">IPUMS</contact>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<contact email=\"portail-epidemiologie@inserm.fr\">Portail Epidemiologie-France</contact>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC11": {
    "description": "A version label and optional date for the metadata document.",
    "use": "Distinguishes revisions of a codebook or metadata record.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<version date=\"2016-05-18\">V2</version>",
        "shortened": false
      },
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<version date=\"2026-12-04\">1</version>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<version date=\"22/07/2014\">2</version>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "DOC12": {
    "description": "A formatted citation for the metadata document.",
    "use": "Helps users cite the documentation itself consistently.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<biblCit>Fujita, Masafumi, 2026, &quot;Replication Data for: &quot;Supply Chain Trade and International Armed Conflict: A Theoretical Explanation of Cold Politics and Hot Econo…</biblCit>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "STD01": {
    "description": "The title of the study or dataset being described.",
    "use": "Identifies the research resource, separately from its metadata document.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<titl>ANES 2004 Time Series Study</titl>",
        "shortened": false
      },
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<titl>Replication Data for: &quot;Supply Chain Trade and International Armed Conflict: A Theoretical Explanation of Cold Politics and Hot Economics&quot;</titl>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<titl>User Extract usa_00003.dat</titl>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<titl xml:lang=\"FR\">Cohorte blessures scolaires en fonction du genre</titl>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<titl xml:lang=\"en\">GLES Cross-Section 2025, Post-Election</titl>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD02": {
    "description": "A study title in another language or parallel form.",
    "use": "Supports discovery and citation across languages.",
    "observed": [
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<parTitl xml:lang=\"EN\">School-Related Injuries as a Function of Gender</parTitl>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<parTitl xml:lang=\"de\">GLES Querschnitt 2025, Nachwahl</parTitl>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD03": {
    "description": "An identifier for the study, such as a repository identifier or DOI.",
    "use": "Connects the description to the intended research resource.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<IDNo agency=\"ICPSR\">4245</IDNo>",
        "shortened": false
      },
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<IDNo agency=\"DOI\">doi:10.7910/DVN/AYOHE0</IDNo>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<IDNo xml:lang=\"en\" agency=\"GESIS\">ZA10100, Version 4.0.0</IDNo>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD04": {
    "description": "A person or organisation responsible for creating the study.",
    "use": "Records who should be credited for the research resource.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<AuthEnty affiliation=\"University of Michigan. Institute for Social Research. Center for Political Studies\">University of Michigan. Institute for Social Research. Center for Political Studies</AuthEnty>",
        "shortened": false
      },
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<AuthEnty affiliation=\"Kwansei Gakuin University\">Fujita, Masafumi</AuthEnty>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<AuthEnty affiliation=\"University of Minnesota\">IPUMS</AuthEnty>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<AuthEnty affiliation=\"INSERM - Institut National de la Santé et de la Recherche\">Bruno Falissard</AuthEnty>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<AuthEnty xml:lang=\"en\">GLES</AuthEnty>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD05": {
    "description": "A person or organisation that produced the study or dataset.",
    "use": "Identifies responsibility for preparing the research resource.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<producer abbr=\"IPUMS\" affiliation=\"University of Minnesota\" role=\"Documentation\">IPUMS</producer>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<producer role=\"Public\">INSERM - Institut National de la Santé et de la Recherche Médicale</producer>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD06": {
    "description": "When the study or dataset was produced.",
    "use": "Places the production of the resource in time.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<prodDate date=\"2026-12-09\">December 9, 2026</prodDate>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD07": {
    "description": "Where the study or dataset was produced.",
    "use": "Adds context to the study citation.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<prodPlac>IPUMS, 50 Willey Hall, 225 - 19th Avenue South, Minneapolis, MN 55455</prodPlac>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<prodPlac>U 669 - INSERM - Institut National de la Santé et de la Recherche - Inserm U669 Maison de Solenn 97 boulevard du Port Royal 75679 Paris Cedex</prodPlac>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD08": {
    "description": "A grant or award number associated with producing the study.",
    "use": "Connects a research resource to its funding record.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<grantNo agency=\"National Science Foundation (SES-0118451)\">National Science Foundation (SES-0118451)</grantNo>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD09": {
    "description": "The organisation or person publishing or distributing the study.",
    "use": "Helps users identify a source for the research resource.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<distrbtr abbr=\"ICPSR\">Ann Arbor, MI: Inter-university Consortium for Political and Social Research</distrbtr>",
        "shortened": false
      },
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<distrbtr>Harvard Dataverse</distrbtr>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<distrbtr>INSERM - Institut National de la Santé et de la Recherche</distrbtr>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<distrbtr xml:lang=\"en\" abbr=\"GESIS\">GESIS Data Archive for the Social Sciences</distrbtr>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD10": {
    "description": "When the study or dataset was published or distributed.",
    "use": "Helps distinguish the release date from collection and production dates.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<distDate date=\"2019-09-05\"/>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<distDate>22/07/2014</distDate>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<distDate date=\"2026\"/>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD11": {
    "description": "A person or organisation to contact about the study.",
    "use": "Gives users a point of contact for research questions or access.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<contact affiliation=\"Kwansei Gakuin University\" email=\"m.fujita88@gmail.com\">Fujita, Masafumi</contact>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<contact affiliation=\"University of Minnesota\" URI=\"https://ipums.org\">IPUMS</contact>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<contact affiliation=\"INSERM - Institut National de la Santé et de la Recherche\" email=\"falissard_b@wanadoo.fr\">Bruno Falissard</contact>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD12": {
    "description": "The person or organisation that deposited the study with a repository.",
    "use": "Records the handover of the research resource to an archive.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<depositr>Fujita, Masafumi</depositr>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<depositr>Bruno Falissard</depositr>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD13": {
    "description": "A URL or URI pointing to the study's landing page.",
    "use": "Gives users a direct route to the resource and its catalogue record.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<holdings URI=\"https://www.icpsr.umich.edu/icpsrweb/ICPSR/studies/4245\"/>",
        "shortened": false
      },
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<holdings URI=\"https://doi.org/10.7910/DVN/AYOHE0\"/>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<holdings xml:lang=\"en\" URI=\"https://search.gesis.org/research_data/ZA10100?lang=en\"/>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD14": {
    "description": "The name of a series to which the study belongs.",
    "use": "Groups related studies, waves or releases under a shared series.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<serName abbr=\"usa\">IPUMS USA</serName>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD15": {
    "description": "A description of the series containing the study.",
    "use": "Explains how a study relates to a wider collection or programme.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<serInfo>DOI:10.18128/D010.V16.0</serInfo>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD16": {
    "description": "A URI attached to the study's series statement.",
    "use": "Links the series description to an external series page or identifier.",
    "observed": [],
    "illustration": "<serStmt URI=\"https://example.org/series\"/>"
  },
  "STD17": {
    "description": "A word or short phrase describing a subject of the study.",
    "use": "Supports topic-based search and discovery.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<keyword vocab=\"thesaurus\">Ashcroft</keyword>",
        "shortened": false
      },
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<keyword xml:lang=\"en\">Social Sciences</keyword>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<keyword xml:lang=\"FR\">blessures scolaires</keyword>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD18": {
    "description": "A subject classification or topic assigned to the study.",
    "use": "Supports browsing with a thematic classification or vocabulary.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<topcClas vocab=\"IPUMS\">Technical Variables -- HOUSEHOLD</topcClas>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<topcClas xml:lang=\"FR\">Médecine générale</topcClas>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD19": {
    "description": "A concise account of the study's purpose, content or scope.",
    "use": "Lets users judge relevance before examining the full dataset.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<abstract>This study is part of the American National Election Study (ANES), a time-series collection of national surveys fielded continuously since 1948. The American…</abstract>",
        "shortened": true
      },
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<abstract>How does trade affect the likelihood of international armed conflict? Recent studies have focused on the relationship between different types of trade and ar…</abstract>",
        "shortened": true
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<abstract xml:lang=\"FR\">Objectif de la base de données : Etudier les caractéristiques et les facteurs de risque des blessures (accidents) scolaires</abstract>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<abstract xml:lang=\"en\">The GLES Cross-Section has a long tradition. Comparable cross-sectional surveys have been available to election researchers since 1994. As the cross-sections…</abstract>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "STD20": {
    "description": "The period that the data describe, such as the years covered by observations.",
    "use": "Distinguishes the time represented by the data from when they were collected.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<timePrd>2004-09 -- 2004-12</timePrd>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<timePrd event=\"single\" date=\"1850\">1850</timePrd>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD21": {
    "description": "The period when the data were collected.",
    "use": "Helps users place the collection process in time.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<collDate event=\"start\">2004-09-07</collDate>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<collDate event=\"start\">1995</collDate>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<collDate date=\"2025-02-24\" event=\"start\"/>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD22": {
    "description": "A country covered by the study.",
    "use": "Supports geographic discovery and interpretation of coverage.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<nation abbr=\"us\">United States</nation>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<nation>France</nation>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<nation xml:lang=\"en\" abbr=\"DE\">Germany</nation>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD23": {
    "description": "The entity analysed, such as a person, household or organisation.",
    "use": "Clarifies what each observation or analysis unit represents.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<anlyUnit>individual</anlyUnit>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<anlyUnit xml:lang=\"fr\">individuel</anlyUnit>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<anlyUnit xml:lang=\"en\">Individual …</anlyUnit>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "STD24": {
    "description": "A controlled-vocabulary concept identifying the unit of analysis.",
    "use": "Makes units of analysis more consistent across descriptions.",
    "observed": [
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<concept vocab=\"AnalysisUnit\" vocabURI=\"https://vocabularies.cessda.eu/v2/vocabularies/AnalysisUnit/2.1?languageVersion=en-2.1\">Individual</concept>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD25": {
    "description": "The population or other set of units to which the study refers.",
    "use": "Helps users understand who or what is included in the study.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<universe>All United States citizens of voting age on or before the 2004 Election Day. Eligible citizens must have resided in housing units in the 48 coterminous state…</universe>",
        "shortened": true
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<universe xml:lang=\"FR\">Elèves inscrits dans les établissements prenant part à l&#x27;étude</universe>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD26": {
    "description": "The general kind of data, such as survey data or administrative records.",
    "use": "Helps users assess the form and origin of the data.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<dataKind>survey data</dataKind>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<dataKind xml:lang=\"FR\">Bases de données issues d’enquêtes</dataKind>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<dataKind xml:lang=\"en\">Numeric …</dataKind>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "STD27": {
    "description": "A controlled-vocabulary concept specifying the kind of data.",
    "use": "Supports consistent comparison and discovery across datasets.",
    "observed": [
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<concept vocab=\"GeneralDataFormat\" vocabURI=\"https://vocabularies.cessda.eu/v2/vocabularies/GeneralDataFormat/2.0?languageVersion=en-2.0\">Numeric</concept>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD28": {
    "description": "The time design of the study, such as cross-sectional or longitudinal.",
    "use": "Helps users understand how observations relate across time.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<timeMeth>Time Series: Discrete</timeMeth>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<timeMeth>Longitudinal: Cohort/Event-based</timeMeth>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<timeMeth xml:lang=\"en\">Cross-section …</timeMeth>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "STD29": {
    "description": "A controlled-vocabulary concept identifying the study's time method.",
    "use": "Supports consistent description of temporal research designs.",
    "observed": [
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<concept vocab=\"TimeMethod\" vocabURI=\"https://vocabularies.cessda.eu/v2/vocabularies/TimeMethod/1.2?languageVersion=en-1.2\">CrossSection</concept>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD30": {
    "description": "The person or organisation that collected the data.",
    "use": "Records responsibility for carrying out data collection.",
    "observed": [
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<dataCollector affiliation=\"INSERM - Institut National de la Santé et de la Recherche\">Bruno Falissard</dataCollector>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD31": {
    "description": "How the sample was selected from the target population.",
    "use": "Helps users assess how participants or units were chosen.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<sampProc>National multistage area probability sample.</sampProc>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<sampProc xml:lang=\"FR\">Tirage au sort des établissement (2 collèges, 2 lycées)</sampProc>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<sampProc xml:lang=\"en\">Probability: Stratified: Disproportional …</sampProc>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "STD32": {
    "description": "A controlled-vocabulary concept identifying the sampling procedure.",
    "use": "Makes sampling methods easier to compare across studies.",
    "observed": [
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<concept vocab=\"SamplingProcedure\" vocabURI=\"https://vocabularies.cessda.eu/v2/vocabularies/SamplingProcedure/1.1?languageVersion=en-1.1\">Probability.Stratified.Disproportional</concept>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD33": {
    "description": "How information was collected, such as an interview or web questionnaire.",
    "use": "Helps users assess how responses or observations were obtained.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<collMode>[computer-assisted personal interview (CAPI)]</collMode>",
        "shortened": false
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<collMode xml:lang=\"FR\">Questionnaire au début de l&#x27;année scolaire puis suivi par le bureau des infirmiers à chaque blessure déclarée</collMode>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<collMode xml:lang=\"en\">Self-administered questionnaire: Web-based (CAWI) …</collMode>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "STD34": {
    "description": "A controlled-vocabulary concept identifying the collection mode.",
    "use": "Supports consistent comparison of collection methods.",
    "observed": [
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<concept vocab=\"ModeOfCollection\" vocabURI=\"https://vocabularies.cessda.eu/v2/vocabularies/ModeOfCollection/4.0?languageVersion=en-4.0\">SelfAdministeredQuestionnaire.CAWI</concept>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD35": {
    "description": "A description or classification of how access to the data is provided.",
    "use": "Helps users understand whether and how they can obtain the data.",
    "observed": [],
    "illustration": "<typeOfAccess>Public use</typeOfAccess>"
  },
  "STD45": {
    "description": "A licence governing the data or metadata, optionally linked to its full terms.",
    "use": "Makes reuse permissions and the scope of a licence easier to identify.",
    "profileNote": "The profile selects dataAccs/license for new licence metadata and preserves legacy notes on import.",
    "observed": [],
    "illustration": "<license type=\"data\" scope=\"study\" URI=\"https://example.org/license\">Reuse terms</license>"
  },
  "STD36": {
    "description": "Restrictions that limit who may access or use the data.",
    "use": "Helps users identify access conditions before applying or reusing data.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<restrctn>Access to these data is restricted. Users interested in obtaining these data must complete a Restricted Data Use Agreement,specify the reason for the request…</restrctn>",
        "shortened": true
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<restrctn xml:lang=\"FR\">Publications</restrctn>",
        "shortened": false
      },
      {
        "key": "gesis",
        "title": "GESIS",
        "file": "examples/gesis-za10100.xml",
        "version": "2.5",
        "snippet": "<restrctn xml:lang=\"en\">A - Data and documents are released for academic research and teaching.</restrctn>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD37": {
    "description": "Conditions that users must observe when using the data.",
    "use": "Communicates terms attached to responsible use.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<conditions>Users of IPUMS USA data must agree to abide by the conditions of use. A user&#x27;s license is valid for one year and may be renewed. Users must agree to the foll…</conditions>",
        "shortened": true
      },
      {
        "key": "pef",
        "title": "PEF",
        "file": "examples/Portail Épidémiologie-France.xml",
        "version": "2.5",
        "snippet": "<conditions>Publications</conditions>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD38": {
    "description": "Additional notes about accessing or using the data.",
    "use": "Captures access information that does not fit the other selected fields.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<notes type=\"DVN:TOU\" level=\"dv\">&lt;a href=&quot;http://creativecommons.org/licenses/by/4.0&quot;&gt;CC BY 4.0&lt;/a&gt;</notes>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "STD39": {
    "description": "The title of a publication related to the study, inside its structured citation.",
    "use": "Identifies the related work and completes a citation when one is present.",
    "profileNote": "The profile makes this title mandatory when a related publication citation exists.",
    "observed": [],
    "illustration": "<titl>Findings from the survey</titl>"
  },
  "STD40": {
    "description": "An identifier, such as a DOI, for a related publication.",
    "use": "Helps users locate and distinguish the related work.",
    "observed": [],
    "illustration": "<IDNo agency=\"DOI\">10.1234/example</IDNo>"
  },
  "STD41": {
    "description": "A formatted citation for a publication related to the study.",
    "use": "Gives readers a conventional reference to the related work.",
    "observed": [],
    "illustration": "<biblCit>Author. Findings from the survey. 2024.</biblCit>"
  },
  "STD42": {
    "description": "The publication or distribution date of a related work.",
    "use": "Places the related publication in time.",
    "observed": [],
    "illustration": "<distDate date=\"2024-01-01\">2024</distDate>"
  },
  "STD43": {
    "description": "A URI pointing to a related publication or its landing page.",
    "use": "Gives users a route to the related work.",
    "observed": [],
    "illustration": "<holdings URI=\"https://example.org/publication\"/>"
  },
  "STD44": {
    "description": "Additional descriptive notes about the study.",
    "use": "Preserves context that does not fit the selected study fields.",
    "observed": [
      {
        "key": "icpsr",
        "title": "ICPSR",
        "file": "examples/icpsr.xml",
        "version": "2.5",
        "snippet": "<notes>&lt;div class=&quot;memberFunded&quot;&gt;&lt;p&gt;Data in this collection are available only to users at ICPSR member institutions.&lt;/p&gt;&lt;/div&gt;</notes>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "FILE01": {
    "description": "An XML identifier for a described data file.",
    "use": "Lets other elements refer to the correct file within the document.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<fileDscr ID=\"f14509515\">…</fileDscr>",
        "shortened": true
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<fileDscr ID=\"ExtractData\">…</fileDscr>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "FILE02": {
    "description": "A URI or URL associated with a data file.",
    "use": "Provides a location or identifier for accessing the file.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<fileDscr URI=\"https://dataverse.harvard.edu/api/access/datafile/14509515\">…</fileDscr>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "FILE03": {
    "description": "The name of a data file, such as survey.csv.",
    "use": "Helps users recognise the described file.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<fileName>dataset.tab</fileName>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<fileName>usa_00003.dat</fileName>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "FILE04": {
    "description": "A description of the contents of a data file.",
    "use": "Explains what the file contains beyond its filename.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<fileCont>Microdata records</fileCont>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "FILE05": {
    "description": "A classification of how the file is organised, such as rectangular or hierarchical.",
    "use": "Helps users understand the file's logical structure.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<fileStrc type=\"rectangular\"/>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "FILE13": {
    "description": "The number of cases recorded for a data file.",
    "use": "Gives users an indication of the file's observation count.",
    "profileNote": "The profile explicitly selects caseQnty as an optional file dimension and references the DDI 2.6 dimensns definition.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<caseQnty>437753</caseQnty>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "FILE14": {
    "description": "The number of variables recorded for a data file.",
    "use": "Gives users an indication of the file's width or complexity.",
    "profileNote": "The profile explicitly selects varQnty as an optional file dimension and references the DDI 2.6 dimensns definition.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<varQnty>29</varQnty>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "FILE06": {
    "description": "The type or format of a data file, optionally including its character encoding.",
    "use": "Helps users select software and understand how to read the file.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<fileType>text/tab-separated-values</fileType>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<fileType charset=\"ISO-8859-1\">ISO-8859-1 data file</fileType>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "FILE07": {
    "description": "The media type of the file, expressed in the file text's mimeType attribute.",
    "use": "Provides a machine-readable indication such as text/csv.",
    "observed": [],
    "illustration": "<fileTxt mimeType=\"text/csv\"/>"
  },
  "FILE08": {
    "description": "A fingerprint record identifying the data content or file bytes.",
    "use": "Supports identification and later verification of data or a file.",
    "profileNote": "The profile selects dataFingerprint for new fingerprint metadata and distinguishes fingerprints of data content from hashes of file bytes.",
    "observed": [],
    "illustration": "<dataFingerprint type=\"data\"><digitalFingerprintValue>example-value</digitalFingerprintValue></dataFingerprint>"
  },
  "FILE09": {
    "description": "The value of a digital fingerprint within a fingerprint record.",
    "use": "Provides the value that can be compared when checking identity.",
    "profileNote": "The profile makes the fingerprint value mandatory when a data fingerprint exists.",
    "observed": [],
    "illustration": "<digitalFingerprintValue>example-value</digitalFingerprintValue>"
  },
  "FILE10": {
    "description": "The specification of the algorithm used to compute a fingerprint.",
    "use": "Explains how the fingerprint value was produced.",
    "observed": [],
    "illustration": "<algorithmSpecification>Example algorithm</algorithmSpecification>"
  },
  "FILE11": {
    "description": "The version of the algorithm used for a fingerprint.",
    "use": "Helps others reproduce or interpret a fingerprint calculation.",
    "observed": [],
    "illustration": "<algorithmVersion>1.0</algorithmVersion>"
  },
  "FILE12": {
    "description": "Additional notes about the data file.",
    "use": "Captures file details not covered by the selected technical fields.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<notes level=\"file\" type=\"VDC:UNF\" subject=\"Universal Numeric Fingerprint\">UNF:6:rXjqCzGWyUvjmMbbQBa04g==</notes>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "VAR01": {
    "description": "A logical group of variables, optionally referencing variables or other groups.",
    "use": "Organises related variables, such as a demographic question set.",
    "observed": [],
    "illustration": "<varGrp name=\"demographics\"/>"
  },
  "VAR02": {
    "description": "A human-readable label for a variable group.",
    "use": "Helps readers understand what the group contains.",
    "observed": [],
    "illustration": "<labl>Demographic variables</labl>"
  },
  "VAR03": {
    "description": "A variable in the dataset, with attributes such as its name and identifiers.",
    "use": "Provides the central description of a measured or recorded column.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<var ID=\"v42859338\" name=\"ccode1\" intrvl=\"contin\">…</var>",
        "shortened": true
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<var ID=\"YEAR\" files=\"ExtractData\" name=\"YEAR\" intrvl=\"discrete\">…</var>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "VAR04": {
    "description": "A variable's physical location in a data file, including its file reference.",
    "use": "Connects a variable description to its location or source file.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<location fileid=\"f14509515\"/>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<location/>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "VAR05": {
    "description": "A concept associated with the variable, optionally using a vocabulary.",
    "use": "Explains the idea measured by the variable in reusable terms.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<concept vocab=\"IPUMS\">Technical Variables -- HOUSEHOLD</concept>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "VAR06": {
    "description": "A short human-readable label for a variable.",
    "use": "Makes a variable easier to recognise than its abbreviated name alone.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<labl>COW 3-digit code 1</labl>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<labl>Census year</labl>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "VAR07": {
    "description": "A fuller description of the variable's content or meaning.",
    "use": "Gives context needed to interpret or reuse the variable.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<txt>YEAR reports the four-digit year when the household was enumerated or included in the census, the ACS, and the PRCS. For the multi-year ACS/PRCS samples, YEA…</txt>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "VAR14": {
    "description": "A question associated with the variable, optionally with an identifier.",
    "use": "Connects a recorded variable to the question used to obtain it.",
    "observed": [],
    "illustration": "<qstn><qstnLit>How old are you?</qstnLit></qstn>"
  },
  "VAR15": {
    "description": "The literal wording of a question associated with the variable.",
    "use": "Lets users see exactly how the question was phrased.",
    "observed": [],
    "illustration": "<qstnLit>How old are you?</qstnLit>"
  },
  "VAR08": {
    "description": "A possible category of a variable, optionally marked as missing.",
    "use": "Organises coded values and identifies categories treated as missing.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<catgry>…</catgry>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "VAR09": {
    "description": "The recorded value or code for a category.",
    "use": "Connects a stored value to its interpretation.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<catValu>1850</catValu>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "VAR10": {
    "description": "A human-readable label for a category value.",
    "use": "Explains what a code such as 1 or 99 means.",
    "observed": [
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<labl>1850</labl>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "VAR11": {
    "description": "The representation type of a variable, such as numeric or character.",
    "use": "Helps users interpret and process the variable's stored values.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<varFormat type=\"numeric\"/>",
        "shortened": false
      },
      {
        "key": "ipums",
        "title": "IPUMS",
        "file": "examples/ipums_sample.xml",
        "version": "2.5",
        "snippet": "<varFormat type=\"numeric\"/>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "VAR12": {
    "description": "A summary statistic associated with a variable, identified by type.",
    "use": "Provides a concise numerical summary of the variable.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<sumStat type=\"vald\">437753.0</sumStat>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "VAR13": {
    "description": "Additional notes about a variable.",
    "use": "Captures interpretation or processing context outside the selected fields.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<notes>UNF:6:oSpkOfql4E3IuDkQBOOPpw==</notes>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "VAR16": {
    "description": "A URI in an external link inside a variable note.",
    "use": "Retains an existing way to point from a variable to an external resource.",
    "profileNote": "The profile retains this existing control for compatibility and notes that DDI 2.6 deprecates ExtLink.",
    "observed": [],
    "illustration": "<ExtLink URI=\"https://example.org/variable\"/>"
  },
  "MAT01": {
    "description": "A supplementary material associated with the study, such as a guide or script.",
    "use": "Connects supporting resources to the metadata record.",
    "profileNote": "The profile selects otherMat for supplementary resources, such as questionnaires, scripts, codebooks and user guides.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<otherMat ID=\"f14509520\" URI=\"https://dataverse.harvard.edu/api/access/datafile/14509520\" level=\"datafile\">…</otherMat>",
        "shortened": true
      }
    ],
    "illustration": null
  },
  "MAT02": {
    "description": "A classification of the kind of supplementary material.",
    "use": "Helps distinguish a questionnaire, guide or other resource by function.",
    "profileNote": "The profile selects typeOfOtherMaterial to describe a resource’s function, rather than its MIME type.",
    "observed": [],
    "illustration": "<typeOfOtherMaterial>User guide</typeOfOtherMaterial>"
  },
  "MAT03": {
    "description": "A human-readable label or title for supplementary material.",
    "use": "Helps users recognise the resource.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<labl>analysis.do</labl>",
        "shortened": false
      }
    ],
    "illustration": null
  },
  "MAT04": {
    "description": "A description of the supplementary material's content.",
    "use": "Explains what the supporting resource contains.",
    "observed": [],
    "illustration": "<txt>Instructions for using the dataset.</txt>"
  },
  "MAT05": {
    "description": "Additional notes about supplementary material.",
    "use": "Preserves context that does not fit the selected material fields.",
    "observed": [
      {
        "key": "dataverse",
        "title": "Dataverse",
        "file": "examples/dataverse_example.xml",
        "version": "2.5",
        "snippet": "<notes level=\"file\" type=\"DATAVERSE:CONTENTTYPE\" subject=\"Content/MIME Type\">text/x-stata-syntax</notes>",
        "shortened": false
      }
    ],
    "illustration": null
  }
};
