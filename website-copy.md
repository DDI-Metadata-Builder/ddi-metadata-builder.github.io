# DDI Codebook Studio Website Copy

Edit the text below and keep the page sections, field IDs and link formatting intact. After saving, ask Codex to sync the website copy. Saving this file alone does not update or publish the site.

[Shared content](#shared-content) · [About](#about) · [Feedback](#feedback) · [Documentation](#documentation) · [Metadata registry](#metadata-registry) · [License](#license) · [Editor](#editor) · [Fields and descriptions](#fields-and-descriptions)

## Shared content

> Shared across all pages via `assets/site-shell.js`. The first announcement repeats as the banner scrolls. Edit it once here.

### Brand and navigation

DDI Codebook Studio

Interactive metadata builder · DDI-Codebook 2.6

[Documentation](documentation.html)

### Announcements

- [Discover new features in the Studio](about.html#updates)
- [Share your use case with us](feedback.html)
- [Help us improve — share your feedback](feedback.html)

### Floating button and footer

[Share feedback](feedback.html)

[About](about.html) · [DDI reference](https://ddialliance.org/) · [GitHub](https://github.com/DDI-Metadata-Builder/ddi-metadata-builder.github.io) · [License](license.html) · [Feedback](feedback.html)

© 2026 Xiaoyao Han · DDI-Codebook schema materials are licensed separately under CC BY 4.0.

## About

> about.html · Browser title

**About DDI Codebook Studio | DDI Metadata Editor**

> Meta description

Learn about DDI Codebook Studio, a browser-based editor for creating, validating, and generating DDI-Codebook 2.6 metadata for research data documentation.

> Page content

### About DDI Codebook Studio

An interactive, browser-based interface for creating structured metadata based on the Data Documentation Initiative (DDI) standard.

#### Updates

23 December 2026

A look at the features currently available in DDI Codebook Studio.

##### Broader metadata coverage

Describe documents, studies, data files, variables and related materials using the fields selected in the application profile. Comprehensive mode offers a wider selection; it is not the complete DDI Codebook.

##### Multilingual metadata

Add language tags to selected descriptive fields and repeat elements for content in different languages. The editor does not automatically translate metadata.

##### Controlled-vocabulary information

Record vocabulary names, URIs and selected concept details where supported, helping make classifications and terms more consistent. Values are entered in the form.

##### Explore practical examples

Load examples from ICPSR, Dataverse, IPUMS, PEF and GESIS to see how different organisations describe their data.

##### Metadata documentation

Explore the [metadata profile](documentation.html) by field, including DDI paths, requirements, explanations and examples.

##### Flexible, repeatable elements

Add and remove supported repeated fields and blocks as needed. Imported repetitions remain available, subject to the selected mode and schema rules.

##### Import and preserve existing XML

Load DDI Codebook XML, including 2.5 files, with a compatibility notice. Unedited XML outside the form is preserved for export.

##### Preview and structural checks

Review live XML or JSON and run profile and selected structural checks before export. These checks do not replace full schema or repository validation.

#### Overview

The DDI Codebook Studio helps researchers, research data managers, data stewards, students, and other users describe research data in a consistent, machine-readable format without needing extensive prior knowledge of DDI, XML, or metadata engineering.

Instead of writing XML from scratch, users complete guided forms. The application maps their entries to the corresponding DDI elements and generates structured metadata for review, download, and further editing.

The tool is particularly suitable for lightweight metadata creation, small and medium-sized research datasets, training, repository preparation, learning DDI representations, batch-processing entry points, and reviewing existing metadata files.

#### Main features

##### Standards-based metadata

The interface is based on the [DDI-Codebook 2.6](https://ddialliance.org/ddi-codebook_v2.6) schema and its [hierarchical structure](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/). Generated documents follow the DDI model supported by this editor.

##### Guided data description

Fields use understandable labels and display the corresponding DDI paths, allowing users to focus on metadata meaning rather than XML syntax.

##### Simple and comprehensive modes

Simple mode focuses on a small set of common metadata elements. Comprehensive mode provides a richer description, including study and dataset identification, creators and distributors, data collection, coverage, access conditions, files, variables, categories, and related resources.

The metadata fields in both modes were selected by reviewing real-world examples and relevant research. Comprehensive mode is a selected subset designed to meet many common documentation needs; it does not include every element in DDI Codebook. For details of the metadata profile, see [Documentation](documentation.html).

##### Import, validation, and export

Users can import supported XML or JSON metadata, edit the mapped fields, review a live XML/JSON preview, run structural DDI checks, and download the result for further validation, repository submission, transformation, or archiving.

#### Using the editor

##### Start a record or load existing metadata

Open the [editor](index.html) to start a new record. To explore the interface, choose **Load example** and select an ICPSR, Dataverse, IPUMS, PEF, or GESIS example. Loading an example replaces the current record in the editor.

To continue working with existing metadata, choose **Import XML / JSON** and select a DDI Codebook XML file or a JSON file exported by this editor. Import one `codeBook` record at a time. The message beside the import controls reports whether the file was loaded.

##### Choose a mode and describe the data

Use **Simple** for a smaller set of fields or **Comprehensive** for the full selection in this application profile. Switch modes at any time: information hidden in the selected mode remains in the current record.

Use the tabs to move between the document, study, files, variables, and related materials. Related materials are available in Comprehensive mode. An asterisk marks a required field. DDI paths below fields identify where values belong; select the **?** icon for the corresponding DDI documentation.

Use an **Add** control where available to create another field or block. Additional instances can be removed with the trash icon. To describe variables, open **Data Description** and select **Add Variable**; categories can be added within a variable.

##### Working with imported XML

The editor is designed around DDI Codebook 2.6. Older Codebook files, including 2.5, can be loaded with a notice; the form and structural checks use 2.6 rules, which may differ from the original version. Import does not automatically change the original version or namespace.

The imported XML remains the source for XML export. Elements, attributes, and repeated instances that are not shown in the form are retained when untouched. To inspect the complete imported structure, switch to **Comprehensive** and open **Advanced XML**. The raw XML editor is available there; **Apply XML** replaces the current in-browser document with the parsed content.

##### Review, validate, and save

The live preview updates as you edit. Choose **XML** or **JSON** to review the corresponding output, then use **Copy** or the download button below the preview. The top **Download XML** button always downloads XML.

Select **Validate XML** to check well-formedness, selected 2.6 structural rules, and the Studio profile requirements. These checks are not complete W3C XML Schema validation or repository-specific validation. Review the messages and use the destination repository’s validator when required.

Use **Clear** to start over after confirmation. Download your work before clearing it or loading a different file or example.

#### Purpose

DDI contains many elements, attributes, relationships, and levels of description. This tool lowers the entry barrier by presenting selected elements in a user-friendly form, connecting them to concrete research-data questions, and generating metadata automatically.

It supports FAIR-oriented practices by helping create richer, more consistent, machine-readable documentation. The tool does not make a dataset FAIR by itself, but it can support FAIR data publication and preservation workflows.

#### Development and acknowledgements

DDI Codebook Studio is independently developed by Xiaoyao Han. Its development takes place in the context of work connected with DIW Berlin and KonsortSWD. These affiliations describe the development context only and do not assert institutional or project copyright ownership or endorsement.

#### Future development

Potential developments include support for DDI Lifecycle and DDI-CDI, reusable templates, expanded multilingual workflows, controlled-vocabulary integrations, repository APIs, direct repository submission, and comparison of uploaded metadata with generated DDI structures.

#### Feedback and contributions

Feedback on supported elements, usability, validation rules, and future features is welcome. Use the [feedback form](feedback.html) to share a problem, suggestion or use case.

## Feedback

> feedback.html · Browser title

**Feedback · DDI Codebook Studio**

> Meta description

Share feedback, report issues, or suggest DDI-Codebook metadata features for DDI Codebook Studio.

> Page content

Help improve the studio

### Share feedback

Tell us what works, what is unclear, or which DDI-Codebook elements would make the tool more useful.

#### Feedback form

Thank you for helping us improve DDI Codebook Studio.

Loading the feedback form…

Having trouble viewing the form? [Open it in a new tab](https://docs.google.com/forms/d/e/1FAIpQLSdx-kjV8eouX3zRK4DLuDINWbf7NuJ0vJ92GIiD5pN4PudtjA/viewform?usp=publish-editor&hl=en).

Shape the studio

#### Call for use cases

How could DDI Codebook Studio support your work? Share a real task or challenge to help guide future improvements.

##### Tell us about

- Your data or documentation workflow

- A need the Studio could help address

- Any ideas for collaboration

[Share a use case in feedback ↓](#feedback-form-title)

## Documentation

> documentation.html · Browser title

**Documentation · DDI Codebook Studio**

> Meta description

Explore the DDI Codebook Studio metadata profile, including elements, DDI paths, attributes, requirements, cardinalities and editor modes.

> Page content

DDI Codebook Studio

### Metadata profile

A reference to the metadata elements selected for the editor, their DDI paths and their use in each mode.

#### About this profile

These fields were selected using real-world examples and relevant research. Comprehensive is a selection for common documentation needs; it does not cover every DDI Codebook element. The editor targets DDI Codebook 2.6 and preserves imported XML outside the selected fields.

The profile is a working draft. Requirements are application choices or contextual schema requirements, not official DDI recommendations. See the [full metadata profile](profiles/ddi-profile.md) for detailed constraints, implementation notes and references.

##### Reading the requirements

**Mandatory**

Required for every record: Document title and Study title.

**Mandatory if …**

Required only when the stated parent exists.

**Recommended**

Recommended by this application profile, but not mandatory.

**Optional**

Available for a more detailed description.

Profile reference

#### Metadata elements

Cardinality is relative to the immediate parent: for example, 0..n means zero or more. Selected attributes are the Comprehensive-mode selection; some controls are hidden in Simple mode.

[Open editor ↗](index.html)

Choose **Explore** on any element to see what it describes, why it is useful and an XML example. Observations from the five included examples show where a path occurs; they do not establish the original selection reason. The profile does not record a separate selection rationale for every element.

Search fields

Placeholder · Name, ID, path or attribute

Mode

All fields

Simple

Comprehensive only

[Document](#document-description) [Study](#study-description) [File](#file-description) [Data](#data-description) [Other material](#other-material)

No matching fields. Try a different search or mode.

Enable JavaScript to view the generated metadata profile reference. The [full metadata profile](profiles/ddi-profile.md) is also available.

#### A few important details

- A related publication citation requires a title; a data fingerprint requires its value and type when the corresponding parent exists.

- Language controls are limited to the paths selected in the profile. Language attributes elsewhere in imported XML are retained.

- Variable external-link URI uses `ExtLink`, which DDI 2.6 deprecates; the control is retained for compatibility.

- Simple-mode fields also appear in Comprehensive mode. Switching modes does not remove metadata that is hidden from the form.

## Metadata registry

> metadata-elements.html · Browser title

**Metadata elements · DDI Codebook Studio**

> Meta description

A field-by-field reference for the DDI Codebook Studio Simple and Comprehensive metadata editors.

> Page content

Current editor field registry

### Metadata elements

Fields and attributes selected for the DDI Codebook Studio, with their requirements and editor modes.

Paths omit the outer `codeBook` element. Requirements are application profile choices; conditional Mandatory entries apply only when the specified parent exists. The attribute list shows the Comprehensive selection; some controls are hidden in Simple mode.

Comprehensive mode covers the selected application profile, not every DDI Codebook element. Imported XML outside this selection is preserved.

**Profile reference**

This list uses the same generated configuration as the editor. Simple fields also appear in Comprehensive mode.

#### Editor fields

Mode and requirement are taken from the application profiles.

Element

DDI path and selected attributes

Requirement and mode

Enable JavaScript to view the current profile fields.

## License

> license.html · Browser title

**License · DDI Codebook Studio**

> Meta description

License information for the DDI Codebook Studio application and its bundled DDI-Codebook 2.6 schema materials.

> Page content

### License

The DDI Codebook Studio application source code is licensed under the MIT License.

MIT License

Copyright (c) 2026 Xiaoyao Han

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

#### DDI-Codebook schema and documentation

The bundled materials in `ddi-c_2-6_2026-04-15/` are third-party DDI-Codebook 2.6 schema and documentation. They remain subject to the included [Creative Commons Attribution 4.0 International (CC BY 4.0) license](ddi-c_2-6_2026-04-15/license.txt). Their attribution and other applicable terms must be retained.

## Editor

> index.html · Browser title

**DDI Codebook Studio – DDI Metadata Editor & XML Generator**

> Meta description

DDI Codebook Studio is a free, browser-based tool for creating, editing, validating, and generating DDI Codebook XML metadata for research data documentation.

> Page content

Validate XML

Import XML / JSON

Load example

ICPSR

Dataverse

IPUMS

PEF

GESIS

Clear

Download XML

Document Description

Study Description

File Description

Data Description

Other Related Material

Advanced XML

##### Advanced XML structures

Inspect and edit the complete XML document, including structures not shown in the metadata form.

Comprehensive

Import a DDI XML document to inspect its complete structure.

Edit raw XML

Use only for structures that cannot be represented safely by the generated controls. Applying XML replaces the current in-browser document after parsing.

Apply XML

#### Live metadata preview

Needs 2 fields

Simple

Comprehensive

XML validation has not run yet.

XML

JSON

Copy

Download XML

Imported XML is retained for XML export. The form edits its supported fields only; all other XML remains intact.

## Fields and descriptions

> These entries correspond to `profiles/ui-specification.md`. Keep field IDs and row order intact when editing labels and descriptions. During sync, update the specification and regenerate the configuration. This document excludes live validation messages, example data, the external Google Form and technical DDI definitions.

### 1.1 Document Description (`docDscr`)

**Description:** Describe the metadata document and its publication details.

| Group | ID | Display name | Description |
|---|---|---|---|
| Document information | DOC01 | Document title | Provide the title and identifiers of the metadata document. |
|  | DOC02 | Subtitle |  |
|  | DOC03 | Document Identifier |  |
| Document creator | DOC04 | Document Author | Identify the authors of the metadata document. |
| Document production | DOC05 | Producer | Describe who produced the document and when and where it was produced. |
|  | DOC06 | Production date |  |
|  | DOC07 | Production place |  |
| Document distribution | DOC08 | Distributor | Describe how the metadata document was distributed. |
|  | DOC09 | Distribution date |  |
|  | DOC10 | Contact |  |
| Document version | DOC11 | Document Version | Provide version information for the metadata document. |
| Bibliographic citation | DOC12 | Citation | Provide a bibliographic citation for the metadata document. |

### 1.2 Study Description (`stdyDscr`)

**Description:** Describe the study, its methodology and conditions of access and use.

#### 1.2.1 Study citation

**Description:** Provide the information needed to identify and cite the study.

| Group | ID | Display name | Description |
|---|---|---|---|
| Study identification | STD01 | Study title | Provide the study title and identifiers. |
|  | STD02 | Parallel title |  |
|  | STD03 | Study identifier |  |
| Study creator | STD04 | Study creator | Identify the individuals or organisations responsible for the study. |
| Study production | STD05 | Producer | Describe the production and funding of the study. |
|  | STD06 | Production date |  |
|  | STD07 | Production place |  |
|  | STD08 | Grant number |  |
| Study distribution | STD09 | Distributor / Publisher | Provide publication, distribution and contact information. |
|  | STD10 | Publication date |  |
|  | STD11 | Contact |  |
|  | STD12 | Depositor |  |
| Study landing page | STD13 | Study landing page | Provide a link to the study landing page. |
| Series information | STDB07 | Series information | Describe the series to which the study belongs. |
|  | STD14 | ↳ Series name |  |
|  | STD15 | ↳ Series information |  |
|  | STD16 | ↳ Series URI |  |

#### 1.2.2 Study information

**Description:** Describe the study topics, scope and data coverage.

| Group | ID | Display name | Description |
|---|---|---|---|
| Subject | STD17 | Keywords | Describe the study topics using keywords and thematic classifications. |
|  | STD18 | Topics |  |
| Study abstract | STD19 | Abstract | Summarise the purpose and content of the study. |
| Summary data description | STDB09 | Summary data description | Describe the temporal and geographic coverage, units of analysis and population of the data. |
|  | STD20 | ↳ Time period covered |  |
|  | STD21 | ↳ Data collection period |  |
|  | STD22 | ↳ Country |  |
|  | STD23 | ↳ Analysis unit |  |
|  | STD24 | ↳↳ Analysis unit concept |  |
|  | STD25 | ↳ Universe |  |
|  | STD26 | ↳ Kind of data |  |
|  | STD27 | ↳↳ Kind of data concept |  |

#### 1.2.3 Methodology

**Description:** Describe how the data were collected.

| Group | ID | Display name | Description |
|---|---|---|---|
| Data collection methodology | STD28 | Time method | Describe the methods, sampling procedures and modes of data collection. |
|  | STD29 | ↳ Time method concept |  |
|  | STD30 | Data collector |  |
|  | STD31 | Sampling procedure |  |
|  | STD32 | ↳ Sampling procedure concept |  |
|  | STD33 | Mode of collection |  |
|  | STD34 | ↳ Mode of collection concept |  |

#### 1.2.4 Data access and use

**Description:** Describe how the data can be accessed and used.

| Group | ID | Display name | Description |
|---|---|---|---|
| Data access | STDB11 | Data access and use | Describe the access arrangements and licences for the data. |
|  | STD35 | ↳ Type of access |  |
|  | STD45 | ↳ License |  |
| Terms of use | STDB12 | ↳ Terms of use | Specify restrictions and conditions for using the data. |
|  | STD36 | ↳↳ Access restrictions |  |
|  | STD37 | ↳↳ Conditions of use |  |
| Data access notes | STD38 | ↳ Data access notes | Provide additional information about data access and use. |

#### 1.2.5 Other study-related materials

**Description:** Identify publications and other materials related to the study.

| Group | ID | Display name | Description |
|---|---|---|---|
| Related publications | STDB14 | Related publications | Provide citation details for publications associated with the study. |
|  | STD39 | ↳ Related publication title |  |
|  | STD40 | ↳ Related publication identifier |  |
|  | STD41 | ↳ Bibliographic citation |  |
|  | STD42 | ↳ Publication date |  |
|  | STD43 | ↳ Related publication URI |  |

#### 1.2.6 Study notes

**Description:** Provide additional information about the study.

| Group | ID | Display name | Description |
|---|---|---|---|
| Study notes | STD44 | Study notes | Provide additional information about the study. |

### 1.3 File Description (`fileDscr`)

**Description:** Describe the data files and their technical characteristics.

| Group | ID | Display name | Description |
|---|---|---|---|
| File | FILEB01 | File |  |
| File Identification | FILE01 | ↳ File identifier | Provide the file identifier and access URL. |
|  | FILE02 | ↳ File URL |  |
| File information | FILEB02 | ↳ File text | Provide the file name and describe its contents. |
|  | FILE03 | ↳↳ File name |  |
|  | FILE04 | ↳↳ File contents |  |
| File structure | FILE05 | ↳↳ File structure | Specify how the data are organised within the file. |
| File dimensions | FILEB03 | ↳↳ File dimensions | Specify the number of cases and variables in the file. |
|  | FILE13 | ↳↳↳ Number of cases |  |
|  | FILE14 | ↳↳↳ Number of variables |  |
| File format | FILE06 | ↳↳ File type | Specify the file format, character encoding and media type. |
|  | FILE07 | ↳↳ MIME type |  |
| Data fingerprint | FILE08 | ↳↳ Data fingerprint | Provide a digital fingerprint to identify or verify the data or file. |
|  | FILE09 | ↳↳↳ Fingerprint value |  |
|  | FILE10 | ↳↳↳ Algorithm specification |  |
|  | FILE11 | ↳↳↳ Algorithm version |  |
| File notes | FILE12 | ↳ Notes | Provide additional information about the data file. |

### 1.4 Data Description (`dataDscr`)

**Description:** Describe the variables and how they are organised.

| Group | ID | Display name | Description |
|---|---|---|---|
| Variable groups | VAR01 | Variable group | Organise related variables into groups. |
|  | VAR02 | ↳ Group label |  |
| Variable | VAR03 | Variable | Describe an individual variable. |
| Variable information | VAR03 | ↳ Variable attributes | Provide labels, descriptions and concepts for the variable. |
|  | VAR06 | ↳ Variable label |  |
|  | VAR07 | ↳ Description |  |
|  | VAR05 | ↳ Concept |  |
| Variable location | VAR04 | ↳ Location | Identify the file associated with the variable location. |
| Question | VAR14 | ↳ Question (including Question ID) | Record the question associated with the variable. |
|  | VAR15 | ↳↳ Question text |  |
| Categories | VAR08 | ↳ Category (including Missing) | Define variable values, their labels and missing-value status. |
|  | VAR09 | ↳↳ Category value |  |
|  | VAR10 | ↳↳ Category label |  |
| Variable format | VAR11 | ↳ Variable format | Specify the representation format of the variable. |
| Summary statistics | VAR12 | ↳ Summary statistics | Provide descriptive statistics for the variable. |
| Variable notes | VAR13 | ↳ Notes | Provide additional information about the variable. |
|  | VAR16 | ↳ Variable external-link URI |  |

### 1.5 Other Related Material (`otherMat`)

**Description:** Describe supplementary materials associated with the study.

| Group | ID | Display name | Description |
|---|---|---|---|
| Other related material | MAT01 | Material | Describe a supplementary material associated with the study. |
| Material identification | MAT01 | ↳ Material attributes | Provide the material identifier, access link and applicable level. |
| Material information | MAT03 | ↳ Material label | Describe the name, type and content of the material. |
|  | MAT02 | ↳ Material type |  |
|  | MAT04 | ↳ Material description |  |
| Material notes | MAT05 | ↳ Notes | Provide additional information about the material. |
