# UI Specification

This document defines UI structure, element arrangement, component types, mode assignment, repeat presentation and interaction conventions. Element and container IDs refer to `ddi-profile.md`. Preserve the existing visual design.

## 1. UI structure

### 1.1 Document Description (`docDscr`)

**Description:** Describe the metadata document and its publication details.

| Subsection | DDI container | Element ID | UI block / field | Component | Repeatable | Repeat display | Mode | Description |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Document information | `titlStmt` | DOC01 | Document title | Field group | — | Single | Both | Provide the title and identifiers of the metadata document. |
|  |  | DOC02 | Subtitle | Field group | + | hide | Comprehensive |  |
|  |  | DOC03 | Document Identifier | Field group | + | hide | Comprehensive |  |
| Document creator | `rspStmt` | DOC04 | Document Author | Field group | + | Inline | Both | Identify the authors of the metadata document. |
| Document production | `prodStmt` | DOC05 | Producer | Field group | + | Inline | Comprehensive | Describe who produced the document and when and where it was produced. |
|  |  | DOC06 | Production date | Date input group | + | hide | Comprehensive |  |
|  |  | DOC07 | Production place | Text input | + | hide | Comprehensive |  |
| Document distribution | `distStmt` | DOC08 | Distributor | Field group | + | Inline | Comprehensive | Describe how the metadata document was distributed. |
|  |  | DOC09 | Distribution date | Date input group | + | hide | Both |  |
|  |  | DOC10 | Contact | Field group | + | Inline | Comprehensive |  |
| Document version | `verStmt` | DOC11 | Document Version | Nested group | + | hide | Comprehensive | Provide version information for the metadata document. |
| Bibliographic citation |  | DOC12 | Citation | Textarea | + | Inline | Comprehensive | Provide a bibliographic citation for the metadata document. |


### 1.2 Study Description (`stdyDscr`)

**Description:** Describe the study, its methodology and conditions of access and use.

#### 1.2.1 Study citation

**Description:** Provide the information needed to identify and cite the study.

| Subsection | DDI container | Element ID | UI block / field | Component | Repeatable | Repeat display | Mode | Description |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Study identification | `titlStmt` | STD01 | Study title | Field group | — | Single | Both | Provide the study title and identifiers. |
|  |  | STD02 | Parallel title | Field group | + | Inline | Comprehensive |  |
|  |  | STD03 | Study identifier | Field group | + | Inline | Both |  |
| Study creator | `rspStmt` | STD04 | Study creator | Field group | + | Inline | Both | Identify the individuals or organisations responsible for the study. |
| Study production | `prodStmt` | STD05 | Producer | Field group | + | Inline | Comprehensive | Describe the production and funding of the study. |
|  |  | STD06 | Production date | Date input group | + | hide | Comprehensive |  |
|  |  | STD07 | Production place | Text input | + | hide | Comprehensive |  |
|  |  | STD08 | Grant number | Field group | + | Inline | Comprehensive |  |
| Study distribution | `distStmt` | STD09 | Distributor / Publisher | Field group | + | - | Both | Provide publication, distribution and contact information. |
|  |  | STD10 | Publication date | Date input group | + | Inline | Comprehensive |  |
|  |  | STD11 | Contact | Field group | + | Inline | Comprehensive |  |
|  |  | STD12 | Depositor | Text input | + | Inline | Comprehensive |  |
| Study landing page | `holdings` | STD13 | Study landing page | URL input | + | Inline | Both | Provide a link to the study landing page. |
| Series information | `serStmt` | STDB07 | Series information | Nested block | + | only as block repeatable | Comprehensive | Describe the series to which the study belongs. |
|  |  | STD14 | ↳ Series name | Field group | + | - | Comprehensive |  |
|  |  | STD15 | ↳ Series information | Textarea | + | - | Comprehensive |  |
|  |  | STD16 | ↳ Series URI | URL input | — | Single | Comprehensive |  |

#### 1.2.2 Study information

**Description:** Describe the study topics, scope and data coverage.

| Subsection | DDI container | Element ID | UI block / field | Component | Repeatable | Repeat display | Mode | Description |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Subject | `subject` | STD17 | Keywords | Field group | + | hide | Comprehensive | Describe the study topics using keywords and thematic classifications. |
|  |  | STD18 | Topics | Field group | + | Inline | Comprehensive |  |
| Study abstract | `stdyInfo` | STD19 | Abstract | Textarea group | + | hide | Both | Summarise the purpose and content of the study. |
| Summary data description | `sumDscr` | STDB09 | Summary data description | Nested block | + | Inline | Comprehensive | Describe the temporal and geographic coverage, units of analysis and population of the data. |
|  |  | STD20 | ↳ Time period covered | Date input group | + | Inline | Comprehensive |  |
|  |  | STD21 | ↳ Data collection period | Date input group | + | Inline | Comprehensive |  |
|  |  | STD22 | ↳ Country | Field group | + | Inline | Comprehensive |  |
|  |  | STD23 | ↳ Analysis unit | Field group | + | Inline | Comprehensive |  |
|  |  | STD24 | ↳↳ Analysis unit concept | Concept | + | Inline | Comprehensive |  |
|  |  | STD25 | ↳ Universe | Textarea group | + | Inline | Comprehensive |  |
|  |  | STD26 | ↳ Kind of data | Field group | + | Inline | Comprehensive |  |
|  |  | STD27 | ↳↳ Kind of data concept | Concept | + | Inline | Comprehensive |  |

#### 1.2.3 Methodology

**Description:** Describe how the data were collected.

| Subsection | DDI container | Element ID | UI block / field | Component | Repeatable | Repeat display | Mode | Description |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Data collection methodology | `dataColl` | STD28 | Time method | Field group | + | Inline | Comprehensive | Describe the methods, sampling procedures and modes of data collection. |
|  |  | STD29 | ↳ Time method concept | Concept | + | Inline | Comprehensive |  |
|  |  | STD30 | Data collector | Field group | + | Inline | Comprehensive |  |
|  |  | STD31 | Sampling procedure | Textarea group | + | Inline | Comprehensive |  |
|  |  | STD32 | ↳ Sampling procedure concept | Concept | + | Inline | Comprehensive |  |
|  |  | STD33 | Mode of collection | Field group | + | Inline | Comprehensive |  |
|  |  | STD34 | ↳ Mode of collection concept | Concept | + | Inline | Comprehensive |  |

#### 1.2.4 Data access and use

**Description:** Describe how the data can be accessed and used.

| Subsection | DDI container | Element ID | UI block / field | Component | Repeatable | Repeat display | Mode | Description |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Data access | `dataAccs` | STDB11 | Data access and use | Nested block | + | Inline | Comprehensive | Describe the access arrangements and licences for the data. |
|  |  | STD35 | ↳ Type of access | Field group | + | Inline | Comprehensive |  |
|  |  | STD45 | ↳ License | Field group | + | Inline | Comprehensive |  |
| Terms of use | `useStmt` | STDB12 | ↳ Terms of use | Nested block | + | Inline | Comprehensive | Specify restrictions and conditions for using the data. |
|  |  | STD36 | ↳↳ Access restrictions | Textarea group | + | Inline | Comprehensive |  |
|  |  | STD37 | ↳↳ Conditions of use | Textarea | + | Inline | Comprehensive |  |
| Data access notes | `dataAccs` | STD38 | ↳ Data access notes | Textarea group | + | Inline | Comprehensive | Provide additional information about data access and use. |

#### 1.2.5 Other study-related materials

**Description:** Identify publications and other materials related to the study.

| Subsection | DDI container | Element ID | UI block / field | Component | Repeatable | Repeat display | Mode | Description |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Related publications | `relPubl` | STDB14 | Related publications | Nested block | + | only as block repeatable | Comprehensive | Provide citation details for publications associated with the study. |
|  | `citation/titlStmt` | STD39 | ↳ Related publication title | Text input | — | hide | Comprehensive |  |
|  |  | STD40 | ↳ Related publication identifier | Field group | + | hide | Comprehensive |  |
|  | `citation` | STD41 | ↳ Bibliographic citation | Textarea | + | hide | Comprehensive |  |
|  | `citation/distStmt` | STD42 | ↳ Publication date | Date input group | + | hide | Comprehensive |  |
|  | `citation/holdings` | STD43 | ↳ Related publication URI | URL input | + | hide | Comprehensive |  |

#### 1.2.6 Study notes

**Description:** Provide additional information about the study.

| Subsection | DDI container | Element ID | UI block / field | Component | Repeatable | Repeat display | Mode | Description |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Study notes | `stdyDscr` | STD44 | Study notes | Textarea | + | Inline | Comprehensive | Provide additional information about the study. |

### 1.3 File Description (`fileDscr`)

**Description:** Describe the data files and their technical characteristics.

| Subsection | DDI container | Element ID | UI block / field | Component | Repeatable | Repeat display | Mode | Description |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| File | `fileDscr` | FILEB01 | File | Nested block | + | Inline | Both |  |
| File Identification | `fileDscr` | FILE01 | ↳ File identifier | Text input | — | Single | Both | Provide the file identifier and access URL. |
|  |  | FILE02 | ↳ File URL | URL input | — | Single | Comprehensive |  |
| File information | `fileTxt` | FILEB02 | ↳ File text | Nested block | + | hide | Both | Provide the file name and describe its contents. |
|  |  | FILE03 | ↳↳ File name | Text input | + | Inline | Both |  |
|  |  | FILE04 | ↳↳ File contents | Textarea group | + | Inline | Comprehensive |  |
| File structure | `fileTxt` | FILE05 | ↳↳ File structure | Attribute group | — | Single | Comprehensive | Specify how the data are organised within the file. |
| File dimensions | `dimensns` | FILEB03 | ↳↳ File dimensions | Nested block | — | Single | Comprehensive | Specify the number of cases and variables in the file. |
|  |  | FILE13 | ↳↳↳ Number of cases | Number input | + | Inline | Comprehensive |  |
|  |  | FILE14 | ↳↳↳ Number of variables | Number input | + | Inline | Comprehensive |  |
| File format | `fileTxt` | FILE06 | ↳↳ File type | Field group | + | Inline | Comprehensive | Specify the file format, character encoding and media type. |
|  |  | FILE07 | ↳↳ MIME type | Text input | — | Single | Comprehensive |  |
| Data fingerprint | `dataFingerprint` | FILE08 | ↳↳ Data fingerprint | Nested block | + | Inline | Comprehensive | Provide a digital fingerprint to identify or verify the data or file. |
|  |  | FILE09 | ↳↳↳ Fingerprint value | Text input | — | Single | Comprehensive |  |
|  |  | FILE10 | ↳↳↳ Algorithm specification | Text input | — | Single | Comprehensive |  |
|  |  | FILE11 | ↳↳↳ Algorithm version | Text input | — | Single | Comprehensive |  |
| File notes | `fileDscr` | FILE12 | ↳ Notes | Textarea group | + | Inline | Comprehensive | Provide additional information about the data file. |

- Reuse the existing Document Description design and shared UI components. Do not introduce new visual styling.
- Each File block contains File Identification and the file text subsections; adding or removing a File acts on the entire block.
- FILEB02 is a structural wrapper spanning File information, File structure, File dimensions, File format and Data fingerprint. The initial UI provides one fileTxt per file; the editor does not provide an add or remove control for this wrapper. Each instance contains all associated subsections. Preserve and expose all imported fileTxt instances for editing.
- For FILE05, use the XSD enumeration for type; show otherType when other is selected.
- For FILE08, display the type attribute using the XSD enumeration without marking the empty optional block as unconditionally required. Keep all fingerprint children within the same instance.
- Use existing attribute, language, help, add and remove controls. Mode assignments are shown in the table.

### 1.4 Data Description (`dataDscr`)

**Description:** Describe the variables and how they are organised.


| Subsection | DDI container | Element ID | UI block / field | Component | Repeatable | Repeat display | Mode | Description |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Variable groups | `varGrp` | VAR01 | Variable group | Nested block | + | Inline | Comprehensive | Organise related variables into groups. |
|  |  | VAR02 | ↳ Group label | Field group | + | Inline | Comprehensive |  |
| Variable | `var` | VAR03 | Variable | Nested block | + | Inline | Both | Describe an individual variable. |
| Variable information | `var` | VAR03 | ↳ Variable attributes | Attribute group | — | Single | Both | Provide labels, descriptions and concepts for the variable. |
|  |  | VAR06 | ↳ Variable label | Field group | + | Inline | Both |  |
|  |  | VAR07 | ↳ Description | Textarea group | + | Inline | Both |  |
|  |  | VAR05 | ↳ Concept | Concept | + | Inline | Comprehensive |  |
| Variable location | `location` | VAR04 | ↳ Location | Attribute group | + | Inline | Comprehensive | Identify the file associated with the variable location. |
| Question | `qstn` | VAR14 | ↳ Question (including Question ID) | Nested block | + | Inline | Comprehensive | Record the question associated with the variable. |
|  |  | VAR15 | ↳↳ Question text | Textarea group | + | Inline | Comprehensive |  |
| Categories | `catgry` | VAR08 | ↳ Category (including Missing) | Nested block | + | Inline | Comprehensive | Define variable values, their labels and missing-value status. |
|  |  | VAR09 | ↳↳ Category value | Text input | — | Single | Comprehensive |  |
|  |  | VAR10 | ↳↳ Category label | Field group | + | Inline | Comprehensive |  |
| Variable format | `var` | VAR11 | ↳ Variable format | Attribute group | — | Single | Both | Specify the representation format of the variable. |
| Summary statistics | `var` | VAR12 | ↳ Summary statistics | Field group | + | Inline | Comprehensive | Provide descriptive statistics for the variable. |
| Variable notes | `var` | VAR13 | ↳ Notes | Textarea group | + | Inline | Comprehensive | Provide additional information about the variable. |
|  |  | VAR16 | ↳ Variable external-link URI | URL input | — | Single | Both |  |

Implementation notes:

- When no variables exist, show + Add Variable; show the first empty Variable block only after the user selects it. Imported variables remain visible. Only additional Variable blocks have a remove control; the first has none.
- Each Variable block contains its attributes and the corresponding Variable location, Variable information, Question, Categories, Variable format, Summary statistics and Variable notes sections. Add and remove whole Variable blocks inline.
- `VAR03` references the same element for its block and attribute display; do not generate duplicate variable elements.
- Display the `dataDscr / var` path and documentation link directly below the Variable name input.
- Keep the Variable external-link URI control in its existing position under each variable. Do not mark it unconditionally mandatory.
- Display Question ID within the question block. Question references select existing question IDs.
- Display Category value and Category label aligned in one row on wide screens; omit the DDI path beneath the Category block itself, while retaining each child element’s path.
- In Comprehensive mode, display Missing within each category block; hide this attribute in Simple mode. Map Yes to `Y`, No to `N`, and preserve an unspecified attribute on import. Use the existing attribute display conventions.
- File, variable, variable-group and question references must resolve to the appropriate target IDs; update references when IDs change and warn before deleting referenced targets.
- Reuse the existing shared UI components and design. Mode assignments are shown in the table.

### 1.5 Other Related Material (`otherMat`)

**Description:** Describe supplementary materials associated with the study.

| Subsection | DDI container | Element ID | UI block / field | Component | Repeatable | Repeat display | Mode | Description |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Other related material | `otherMat` | MAT01 | Material | Nested block | + | Inline | Comprehensive | Describe a supplementary material associated with the study. |
| Material identification | `otherMat` | MAT01 | ↳ Material attributes | Attribute group | — | Single | Comprehensive | Provide the material identifier, access link and applicable level. |
| Material information | `otherMat` | MAT03 | ↳ Material label | Field group | + | Inline | Comprehensive | Describe the name, type and content of the material. |
|  |  | MAT02 | ↳ Material type | Concept | + | Inline | Comprehensive |  |
|  |  | MAT04 | ↳ Material description | Textarea group | + | Inline | Comprehensive |  |
| Material notes | `otherMat` | MAT05 | ↳ Notes | Textarea group | + | Inline | Comprehensive | Provide additional information about the material. |

- MAT01 is referenced twice intentionally: for the repeatable material block and its attribute inputs.
- Render the required level attribute using the shared attribute component; offer suggested values without restricting valid custom tokens.
- Reuse the existing controlled vocabulary, language, help, add/remove and styling conventions. Mode assignments are shown in the table.
- XML generation follows schema order, not UI order. Preserve unsupported imported children and legacy attributes.

## 2. UI conventions

### 2.1 Standard UI symbols

| Symbol | Meaning | Function | Placement |
| --- | --- | --- | --- |
| `*` | Mandatory | Indicates a mandatory element | After the field label |
| `+` | Add | Adds another instance of an element or block | At the corresponding element or block, or in its secondary menu for On demand |
| Ellipsis (`…`) | More actions | Provides secondary actions, including adding a rarely repeated instance | In the corresponding block header |
| Trash icon | Remove | Removes the corresponding instance | Within the corresponding element or block |
| `?` | Help | Links to official DDI element documentation | Next to the DDI XPath |
| Chevron | Expand / Collapse | Expands or collapses a section, subsection, or block | In the corresponding header |
| `—` | Not repeatable | No repeat interaction is provided | Specification only; not displayed in the UI |
| `↳` | Child | Indicates a child element or block | Specification only |
| `↳↳` | Nested child | Indicates a nested child element | Specification only |
| `↳↳↳` | Deeper nested child | Indicates a third nesting level | Specification only |

### 2.2 Repeatability

- `+` indicates an available add action at the specified element or block level; its visibility and placement follow `Repeat display`.
- Element-level repeatability duplicates the entire element, including its supported attributes.
- Block-level repeatability duplicates the entire block, including its child elements.
- Add and remove controls must respect application profile cardinality and official XSD constraints.
- Use the Mandatory badge for the two profile-mandatory titles. Do not show an unconditional Mandatory badge or a separate inline explanation for fields or attributes required only when an optional parent is present; retain schema and profile validation.
- Do not display Recommended badges on section titles. Recommended remains a profile requirement and is available in Documentation and validation results.

### 2.3 Documentation links

- In all five modules, keep the full DDI path and `?` link below the inputs. Place each `@attribute` at the right of the label above its own input, using the Study Description template. Place `@xml:lang` beside the compact `language` label. Do not collect attributes beside a section title or append them to the bottom path.

- Each displayed DDI element should have a corresponding help link.
- Generate documentation links dynamically using the DDI version and element name.
- Newly added or modified elements should automatically receive corresponding documentation links.

### Language controls

Show the compact language control only for the element and container paths selected in `ddi-profile.md`, rather than on every element that permits `xml:lang` in the schema. Do not show language controls for `serStmt` or `relPubl` containers, or for the study publication date (`distDate`). Imported language attributes outside this selection remain in the XML.

### 2.4 Standard component types

| Component | Definition |
| --- | --- |
| Text input | Single-line text input |
| Number input | Non-negative integer input for counts |
| Textarea | Multi-line text input |
| Field group | Element value and its supported attributes |
| Textarea group | Multi-line element value and its supported attributes |
| Date input group | Date-related element value and its supported attributes |
| URL input | URI or URL attribute input |
| Concept | Concept value with vocabulary attributes |
| Nested block | Container consisting of multiple elements or blocks |
| Nested group | Grouped nested inputs |
| Attribute group | Attribute inputs for an element without a direct text value |

### 2.5 Mode assignment

The Mode column records the selected visibility. Values:

| Value | Meaning |
|---|---|
| `Simple` | Display in simple mode only |
| `Comprehensive` | Display in comprehensive mode only |
| `Both` | Display in both modes |
| (blank) | Not yet assigned; preserve existing behavior |

A mode assignment must not make a mandatory field or an applicable conditional mandatory field inaccessible when its parent is shown. Flag conflicting parent/child mode assignments rather than silently changing them. Mode controls UI visibility, not XSD validity or XML parsing coverage.

### 2.6 Section and subsection descriptions

- Display each section or subsection description directly below its heading, using the existing subtitle style (for example, Data file: “Describe the source file.”).
- Module descriptions are defined by the `Description:` line beneath each module heading. Numbered intermediate headings and their Description lines organise this specification only and are not displayed separately.
- Subsection descriptions are defined in the `Description` column of the UI structure tables. Blank cells on continuation rows inherit the subsection context and do not create additional descriptions.
- Where an intermediate heading and a subsection refer to the same visible UI block, render the description only once. If a repeatable block has its own heading, display its description within that block.
- Treat these descriptions as UI-only text. Do not write them into DDI XML or use them as field values or validation rules.
- Keep descriptions concise, action-oriented and consistent across sections. Reuse the existing subtitle styling without changing the layout, colours, typography or interactions.
- Derive displayed descriptions from this specification so that changes propagate to the UI without separately editing hard-coded text.

### 2.7 Repeatable element presentation

Cardinality defines supported occurrences; `Repeat display` defines presentation only. The DDI application profile remains authoritative for minimum and maximum occurrence constraints.

After loading a metadata document or example, initially collapse editor sections with no displayed metadata values and leave populated sections open. Users can expand or collapse sections themselves; retain their choice while editing and switching modes. Newly added sections remain open for entry.

| Repeat display | Definition |
|---|---|
| `Single` | Display one field or block without repeat controls; use only for non-repeatable UI rows. |
| `Inline` | Display repeated instances sequentially in the same section or parent block, with shared add/remove controls. |
| `hide` | Hide the add control while keeping existing instances available for editing. |
| `On demand` | Display a normal form without tabs for zero or one instance. Provide a secondary add action. Show instance navigation when two or more instances exist; hide it again when only one remains. |
| `Tabs` | Organise complex repeated objects with the existing tab or equivalent navigation component and a clearly accessible add action. |

- The table assignments are editable presentation defaults, not new profile constraints or frequency measurements.
- `+` rows must have `Inline`, `On demand`, `Tabs`, `hide`, or an explicit block-only repeat setting; `—` rows use `Single`. Attribute-display rows are not independent repeated objects even when their parent is repeatable.
- An optional absent element may be represented by an empty editor or an add action; do not generate empty XML solely because an editor is visible.
- All imported instances must remain accessible and editable, including nested containers. Do not truncate or merge repeated instances when switching modes or presentation strategies.
- Respect minimum and maximum cardinality, preserve values, attributes, child elements and ordering, and use stable instance identities.
- For repeatable profile containers not explicitly represented by a repeatable UI row, display their instances Inline at the corresponding hierarchy level, unless a deliberate profile restriction is documented. Never silently flatten separate container instances. On demand is reserved for future use and is not currently used.
- Reuse the shared components and visual/interaction conventions in section 4. No section-specific redesign is implied.

## 3. Synchronisation rules

- The DDI application profile defines metadata elements, XPath, attributes, requirements and cardinality.
- The UI specification defines grouping, display order, component types, interaction placement, repeat presentation, mode assignment and section/subsection descriptions.
- Stable element and container IDs establish the connection between the two documents.
- Shared metadata information must be derived from its authoritative source rather than hard-coded separately.
- Automatically detect duplicate IDs, unresolved references, inconsistent repeatability, invalid nesting and incompatible mode assignments.
- Regenerate the shared application configuration after either document changes. UI rendering, XML generation, XML loading and profile validation should consume that configuration.
- Keep application profile validation separate from official DDI XSD validation. Verify draft constraints against the XSD before implementing them.
- Do not silently drop existing XML elements because they are hidden in a mode.
- Existing visual design and styling must remain unchanged unless explicitly specified.


## 4. Reusable editor template

- Reuse the Document Description editor’s existing colours, section headings, icons and spacing.
- Align field and attribute labels and their input boxes. Place language beside its label in the compact control, with `@xml:lang` beside the label.
- Show add controls according to the repeat-display settings. The first instance has no remove icon; only additional repeated instances show a remove icon.
- Preserve the existing Simple and Comprehensive assignments where the Mode column is blank.
