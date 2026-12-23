# DDI Application Profile

Target: DDI Codebook 2.6. Working draft; paths, attributes and cardinalities are carried forward from the previous draft and require XSD verification before implementation. The Requirement column records this application profile: Mandatory for the two document and study titles, Recommended for other Simple-mode fields, and Optional for Comprehensive-only fields. Conditional mandatory entries are required by the DDI schema only when their parent is present. These categories are application choices or contextual schema requirements, not official DDI recommendations. Cardinality is relative to the immediate parent. Language controls are selected using the CESSDA CDC DDI 2.6 profile, observed GESIS example usage, and previously selected text fields; other imported language attributes remain preserved in XML. IDs are stable references for `ui-specification.md`.

### Language attribute selection

The application shows `@xml:lang` where it is listed for the relevant path in the [CESSDA CDC DDI 2.6 profile](https://cmv.cessda.eu/profiles/cdc/ddi-2.6/2.0.0/profile.html), appears in the GESIS ZA10100 example, or was previously selected for a descriptive text field in this application. Container language controls are not displayed. The study publication date also omits a language control as an application-specific choice, even though CESSDA lists these locations.

CESSDA is a reference for selecting language controls; its Mandatory and Recommended rules are not automatically adopted as validation rules in this application. Existing language attributes at unselected paths remain in imported XML and can be inspected with Advanced XML.

## 1. Document Description (`docDscr`)

Base XPath: `/codeBook/docDscr/citation/`.

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| DOC01 | Document title | `titlStmt/titl` | `@xml:lang` | Mandatory | 1..1 |
| DOC02 | Subtitle | `titlStmt/subTitl` | `@xml:lang` | Optional | 0..n |
| DOC03 | Document identifier | `titlStmt/IDNo` | `@agency` | Optional | 0..n |
| DOC04 | Document author | `rspStmt/AuthEnty` | `@affiliation`, `@xml:lang` | Recommended | 0..n |
| DOC05 | Document producer | `prodStmt/producer` | `@affiliation` | Optional | 0..n |
| DOC06 | Production date | `prodStmt/prodDate` | `@date` | Optional | 0..n |
| DOC07 | Production place | `prodStmt/prodPlac` | — | Optional | 0..n |
| DOC08 | Distributor | `distStmt/distrbtr` | — | Optional | 0..n |
| DOC09 | Distribution date | `distStmt/distDate` | `@date` | Recommended | 0..n |
| DOC10 | Distribution contact | `distStmt/contact` | `@affiliation`, `@email` | Optional | 0..n |
| DOC11 | Document version | `verStmt/version` | `@date` | Optional | 0..n |
| DOC12 | Bibliographic citation | `biblCit` | — | Optional | 0..n |

### 1.1 Container constraints (draft)

| Container | Cardinality | Attributes |
| --- | --- | --- |
| `docDscr` | 0..n | — |
| `docDscr/citation` | 0..1 | — |
| `citation/titlStmt` | 1..1 | — |
| `citation/rspStmt` | 0..1 | — |
| `citation/prodStmt` | 0..1 | — |
| `citation/distStmt` | 0..1 | — |
| `citation/verStmt` | 0..n | — |


## 2. Study Description (`stdyDscr`)

Base XPath: `/codeBook/stdyDscr/`.

### 2.1 Study citation

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| STD01 | Study title | `citation/titlStmt/titl` | `@xml:lang` | Mandatory | 1..1 |
| STD02 | Parallel title | `citation/titlStmt/parTitl` | `@xml:lang` | Optional | 0..n |
| STD03 | Study identifier | `citation/titlStmt/IDNo` | `@agency`, `@xml:lang` | Recommended | 0..n |
| STD04 | Study creator | `citation/rspStmt/AuthEnty` | `@affiliation`, `@agentIdentifier`, `@typeOfAgentIdentifier`, `@xml:lang` | Recommended | 0..n |
| STD05 | Producer | `citation/prodStmt/producer` | `@abbr`, `@affiliation`, `@role` | Optional | 0..n |
| STD06 | Production date | `citation/prodStmt/prodDate` | `@date` | Optional | 0..n |
| STD07 | Production place | `citation/prodStmt/prodPlac` | — | Optional | 0..n |
| STD08 | Grant number | `citation/prodStmt/grantNo` | `@agency`, `@role`, `@xml:lang` | Optional | 0..n |
| STD09 | Distributor / Publisher | `citation/distStmt/distrbtr` | `@abbr`, `@xml:lang` | Recommended | 0..n |
| STD10 | Publication date | `citation/distStmt/distDate` | `@date` | Optional | 0..n |
| STD11 | Contact | `citation/distStmt/contact` | `@affiliation`, `@email`, `@URI` | Optional | 0..n |
| STD12 | Depositor | `citation/distStmt/depositr` | — | Optional | 0..n |
| STD13 | Study landing page | `citation/holdings` | `@URI`, `@xml:lang` | Recommended | 0..n |
| STD14 | Series name | `citation/serStmt/serName` | `@abbr`, `@xml:lang` | Optional | 0..n |
| STD15 | Series information | `citation/serStmt/serInfo` | `@xml:lang` | Optional | 0..n |
| STD16 | Series URI | `citation/serStmt/@URI` | — | Optional | 0..1 |

### 2.2 Study information

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| STD17 | Keywords | `stdyInfo/subject/keyword` | `@xml:lang`, `@vocab`, `@vocabURI` | Optional | 0..n |
| STD18 | Topics | `stdyInfo/subject/topcClas` | `@vocab`, `@vocabURI`, `@xml:lang` | Optional | 0..n |
| STD19 | Abstract | `stdyInfo/abstract` | `@xml:lang` | Recommended | 0..n |
| STD20 | Time period covered | `stdyInfo/sumDscr/timePrd` | `@event`, `@date` | Optional | 0..n |
| STD21 | Data collection period | `stdyInfo/sumDscr/collDate` | `@event`, `@date`, `@xml:lang` | Optional | 0..n |
| STD22 | Country | `stdyInfo/sumDscr/nation` | `@abbr`, `@xml:lang` | Optional | 0..n |
| STD23 | Analysis unit | `stdyInfo/sumDscr/anlyUnit` | `@xml:lang` | Optional | 0..n |
| STD24 | Analysis unit concept | `stdyInfo/sumDscr/anlyUnit/concept` | `@vocab`, `@vocabURI` | Optional | 0..n |
| STD25 | Universe | `stdyInfo/sumDscr/universe` | `@xml:lang` | Optional | 0..n |
| STD26 | Kind of data | `stdyInfo/sumDscr/dataKind` | `@xml:lang` | Optional | 0..n |
| STD27 | Kind of data concept | `stdyInfo/sumDscr/dataKind/concept` | `@vocab`, `@vocabURI` | Optional | 0..n |

### 2.3 Methodology

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| STD28 | Time method | `method/dataColl/timeMeth` | `@xml:lang` | Optional | 0..n |
| STD29 | Time method concept | `method/dataColl/timeMeth/concept` | `@vocab`, `@vocabURI` | Optional | 0..n |
| STD30 | Data collector | `method/dataColl/dataCollector` | `@abbr`, `@affiliation`, `@role` | Optional | 0..n |
| STD31 | Sampling procedure | `method/dataColl/sampProc` | `@xml:lang` | Optional | 0..n |
| STD32 | Sampling procedure concept | `method/dataColl/sampProc/concept` | `@vocab`, `@vocabURI` | Optional | 0..n |
| STD33 | Mode of collection | `method/dataColl/collMode` | `@xml:lang` | Optional | 0..n |
| STD34 | Mode of collection concept | `method/dataColl/collMode/concept` | `@vocab`, `@vocabURI` | Optional | 0..n |

### 2.4 Data access and use

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| STD35 | Type of access | `dataAccs/typeOfAccess` | `@vocab` | Optional | 0..n |
| STD45 | License | `dataAccs/license` | `@URI`, `@type`, `@scope`, `@xml:lang` | Optional | 0..n |
| STD36 | Access restrictions | `dataAccs/useStmt/restrctn` | `@xml:lang` | Optional | 0..n |
| STD37 | Conditions of use | `dataAccs/useStmt/conditions` | — | Optional | 0..n |
| STD38 | Data access notes | `dataAccs/notes` | `@type`, `@level` | Optional | 0..n |

- License attributes: `@type` (data or metadata), `@scope` (study or question), `@URI` (license document URL), and `@xml:lang` are optional. Recommend `type="data"` and `scope="study"` for study data licenses.
- Use `dataAccs/license` for new license metadata; preserve legacy `notes` with `type="DVN:TOU"` on import. Convert only explicitly identified licenses, not arbitrary terms of use.
- Selected child order: typeOfAccess, license, useStmt, notes.
- Reference: [DDI 2.6 license](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/schemas/codebook_xsd/elements/license.html).

### 2.5 Other study-related materials

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| STD39 | Related publication title | `othrStdyMat/relPubl/citation/titlStmt/titl` | `@xml:lang` | Mandatory if publication citation exists | 1..1 |
| STD40 | Related publication identifier | `othrStdyMat/relPubl/citation/titlStmt/IDNo` | `@agency` | Optional | 0..n |
| STD41 | Bibliographic citation | `othrStdyMat/relPubl/citation/biblCit` | `@xml:lang` | Optional | 0..n |
| STD42 | Publication date | `othrStdyMat/relPubl/citation/distStmt/distDate` | `@date` | Optional | 0..n |
| STD43 | Related publication URI | `othrStdyMat/relPubl/citation/holdings` | `@URI`, `@xml:lang` | Optional | 0..n |

### 2.6 Study notes

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| STD44 | Study notes | `notes` | — | Optional | 0..n |

Related publications (`relPubl`) are a provisional choice for other study-related materials. `holdings` uses its `@URI` attribute for the landing page.

### 2.7 Container constraints (draft; verify against XSD)

| Container ID | DDI XPath | Cardinality (draft) | Attributes |
| --- | --- | --- | --- |
| STDB01 | `/codeBook/stdyDscr` | 1..n | — |
| STDB02 | `citation` | 1..n | — |
| STDB03 | `citation/titlStmt` | 1..1 | — |
| STDB04 | `citation/rspStmt` | 0..1 | — |
| STDB05 | `citation/prodStmt` | 0..1 | — |
| STDB06 | `citation/distStmt` | 0..1 | — |
| STDB07 | `citation/serStmt` | 0..n | — |
| STDB08 | `stdyInfo` | 0..n | — |
| STDB09 | `stdyInfo/sumDscr` | 0..n | — |
| STDB10 | `method` | 0..n | — |
| STDB11 | `dataAccs` | 0..n | — |
| STDB12 | `dataAccs/useStmt` | 0..n | — |
| STDB13 | `othrStdyMat` | 0..n | — |
| STDB14 | `othrStdyMat/relPubl` | 0..n | — |

## 3. File Description (`fileDscr`)

Base XPath: `/codeBook/fileDscr/`.

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| FILE01 | File identifier | `@ID` | — | Recommended | 0..1 |
| FILE02 | File URL | `@URI` | — | Optional | 0..1 |
| FILE03 | File name | `fileTxt/fileName` | `@xml:lang` | Recommended | 0..n |
| FILE04 | File contents | `fileTxt/fileCont` | `@xml:lang` | Optional | 0..n |
| FILE05 | File structure | `fileTxt/fileStrc` | `@type`, `@otherType` | Optional | 0..1 |
| FILE13 | Number of cases | `fileTxt/dimensns/caseQnty` | — | Optional | 0..n |
| FILE14 | Number of variables | `fileTxt/dimensns/varQnty` | — | Optional | 0..n |
| FILE06 | File type | `fileTxt/fileType` | `@charset`, `@xml:lang` | Optional | 0..n |
| FILE07 | MIME type | `fileTxt/@mimeType` | — | Optional | 0..1 |
| FILE08 | Data fingerprint | `fileTxt/dataFingerprint` | `@type` | Optional | 0..n |
| FILE09 | Digital fingerprint value | `fileTxt/dataFingerprint/digitalFingerprintValue` | — | Mandatory if data fingerprint exists | 1..1 |
| FILE10 | Algorithm specification | `fileTxt/dataFingerprint/algorithmSpecification` | — | Optional | 0..1 |
| FILE11 | Algorithm version | `fileTxt/dataFingerprint/algorithmVersion` | — | Optional | 0..1 |
| FILE12 | File notes | `notes` | `@level`, `@type`, `@subject`, `@xml:lang` | Optional | 0..n |

### 3.1 Container constraints

| Container ID | DDI XPath | XSD cardinality | Attributes |
| --- | --- | --- | --- |
| FILEB01 | `/codeBook/fileDscr` | 0..n | — |
| FILEB02 | `fileTxt` | 0..n | — |
| FILEB03 | `fileTxt/dimensns` | 0..1 | — |

### 3.2 Attribute and implementation constraints

| XPath (relative) | Constraint |
| --- | --- |
| `@ID` | xs:ID; unique across the XML document; valid NCName. |
| `fileTxt/fileStrc/@type` | Optional; rectangular (default), hierarchical, relational, nested, other. |
| `fileTxt/fileStrc/@otherType` | xs:NMTOKEN; use when type is other. |
| `fileTxt/fileType/@charset` | Optional string; describes the data file encoding, not the XML encoding. |
| `fileTxt/@mimeType` | Optional string; use registered media types where applicable. |
| `fileTxt/dataFingerprint/@type` | Mandatory when dataFingerprint exists; data or dataFile. |

- Cardinality is relative to the immediate parent. Language controls are selected using the CESSDA CDC DDI 2.6 profile, observed GESIS example usage, and previously selected text fields; other imported language attributes remain preserved in XML. FILE09 is required only when FILE08 exists.
- Generate XML children in XSD sequence, independently of UI display order: fileName, dataFingerprint, fileCont, fileStrc, dimensns, fileType (for the selected fileTxt elements).
- File dimensions: `caseQnty` and `varQnty` are optional and repeatable within `dimensns`; emit caseQnty before varQnty. Use non-negative integer inputs for counts as a profile convention. Do not generate an empty dimensions container for blank inputs. [DDI 2.6 dimensns](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/schemas/codebook_xsd/elements/dimensns.html).
- Use dataFingerprint for new fingerprint metadata. UNF describes data content (`type="data"`); byte-level file hashes use `type="dataFile"`.
- Preserve legacy `notes` with `type="VDC:UNF"` on import; convert only through an explicit mapping operation. Do not silently rewrite existing XML.
- Other proposed file additions remain outside this profile pending selection.

Schema references: [fileDscr](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/schemas/codebook_xsd/elements/fileDscr.html), [fileTxt](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/schemas/codebook_xsd/elements/fileTxt.html), [fileStrc](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/schemas/codebook_xsd/elements/fileStrc.html), [fileType](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/schemas/codebook_xsd/elements/fileType.html), [dataFingerprintType](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/schemas/codebook_xsd/complexTypes/dataFingerprintType.html).

## 4. Data Description (`dataDscr`)

Base XPath: `/codeBook/dataDscr/`.

### 4.1 Variable groups

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| VAR01 | Variable group | `varGrp` | `@ID`, `@name`, `@type`, `@otherType`, `@var`, `@varGrp` | Optional | 0..n |
| VAR02 | Group label | `varGrp/labl` | `@xml:lang` | Optional | 0..n |

### 4.2 Variables

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| VAR03 | Variable | `var` | `@ID`, `@name`, `@files`, `@intrvl`, `@qstn` | Recommended | 0..n |
| VAR04 | Variable location | `var/location` | `@fileid` | Optional | 0..n |
| VAR05 | Variable concept | `var/concept` | `@vocab`, `@vocabURI` | Optional | 0..n |
| VAR06 | Variable label | `var/labl` | `@xml:lang` | Recommended | 0..n |
| VAR07 | Variable description | `var/txt` | `@xml:lang` | Recommended | 0..n |
| VAR14 | Question | `var/qstn` | `@ID` | Optional | 0..n |
| VAR15 | Question text | `var/qstn/qstnLit` | `@xml:lang` | Optional | 0..n |
| VAR08 | Category | `var/catgry` | `@missing` | Optional | 0..n |
| VAR09 | Category value | `var/catgry/catValu` | — | Optional | 0..1 |
| VAR10 | Category label | `var/catgry/labl` | `@xml:lang` | Optional | 0..n |
| VAR11 | Variable format | `var/varFormat` | `@type` | Recommended | 0..1 |
| VAR12 | Summary statistics | `var/sumStat` | `@type`, `@otherType` | Optional | 0..n |
| VAR13 | Variable notes | `var/notes` | `@xml:lang` | Optional | 0..n |
| VAR16 | Variable external-link URI | `var/notes/ExtLink/@URI` | — | Recommended | 0..1 |

### 4.3 Attribute and reference constraints

| Attribute path | Constraint |
| --- | --- |
| `var/@ID`, `varGrp/@ID`, `var/qstn/@ID` | Optional XML IDs; unique across the document. An ID is necessary for a referenced target. |
| `varGrp/@var` | IDREFS referencing `var/@ID` |
| `varGrp/@varGrp` | IDREFS referencing `varGrp/@ID` |
| `var/@files` | IDREFS referencing `fileDscr/@ID` |
| `var/location/@fileid` | IDREF referencing `fileDscr/@ID` |
| `var/@qstn` | IDREFS referencing `var/qstn/@ID` |
| `var/@intrvl` | `discrete` or `contin`; XSD default: `discrete` |
| `var/catgry/@missing` | Optional; `Y` or `N`; XSD default: `N` |
| `var/varFormat/@type` | `numeric` or `character` |
| `var/notes/ExtLink/@URI` | Mandatory when `ExtLink` exists; the link itself is optional. |

### 4.4 Implementation notes

- Use `var/@files` for file membership, `var/location` for physical location, and `varGrp` for logical grouping. Preserve imported representations.
- Define question content in `qstnLit`; use question IDs when referencing questions. Do not generate dangling references.
- Do not interpret `@missing` as a missing observation count. It marks a category as missing. Preserve omitted attributes on import; omission has the schema default `N`.
- Generate elements in official XSD order, independently of UI order. For the selected variable children: `location`, `labl`, `qstn`, `sumStat`, `txt`, `catgry`, `concept`, `varFormat`, `notes`.
- Question structure and missing-category values checked against official DDI 2.6 documentation; remaining draft constraints require XSD verification before implementation.

- DDI 2.6 deprecates `ExtLink`; retain the existing control and imported links for compatibility.

## 5. Other Related Material (`otherMat`)

Base XPath: `/codeBook/`. Child cardinalities are relative to their immediate parent.

| ID | Element | DDI XPath (relative) | Attributes | Requirement | Cardinality |
| --- | --- | --- | --- | --- | --- |
| MAT01 | Other material | `otherMat` | `@ID`, `@URI`, `@level`, `@xml:lang` | Optional | 0..n |
| MAT02 | Material type | `otherMat/typeOfOtherMaterial` | `@xml:lang`, `@vocab`, `@vocabURI`, `@vocabInstanceURI`, `@vocabInstanceCodeTerm` | Optional | 0..n |
| MAT03 | Material label | `otherMat/labl` | `@xml:lang` | Optional | 0..n |
| MAT04 | Material description | `otherMat/txt` | `@xml:lang` | Optional | 0..n |
| MAT05 | Material notes | `otherMat/notes` | `@level`, `@type`, `@subject`, `@xml:lang` | Optional | 0..n |

### 5.1 Attribute constraints

| Attribute path | Constraint |
| --- | --- |
| `otherMat/@ID` | Optional xs:ID; unique across the XML document |
| `otherMat/@URI` | Optional URL or URN (XSD: xs:string) |
| `otherMat/@level` | Mandatory when otherMat is present; xs:NMTOKEN; suggested values: data, datafile, studydsc, study; not an enumeration |
| `otherMat/@type` | Deprecated; preserve imported values but use typeOfOtherMaterial for new records |

### 5.2 Implementation notes

- Use otherMat for supplementary resources, such as questionnaires, scripts, codebooks and user guides. Material type denotes the function of the resource, not its MIME type.
- Reuse the controlled vocabulary component for typeOfOtherMaterial; do not enforce a particular vocabulary.
- Preserve Dataverse MIME type notes (`type="DATAVERSE:CONTENTTYPE"`, `subject="Content/MIME Type"`) on import. otherMat has no dedicated mimeType attribute in DDI 2.6. Do not invent one.
- Selected child order: typeOfOtherMaterial, labl, txt, notes. The official schema additionally allows table*, citation?, and recursive otherMat*; these are outside this initial profile, but must not be silently discarded on import/export.
- Recommended fields are profile recommendations, not XSD requirements. The selected paths, attributes and cardinalities were checked against the DDI 2.6 otherMatType and typeOfOtherMaterial documentation.
- References: [otherMat](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/schemas/codebook_xsd/elements/otherMat.html), [otherMatType](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/schemas/codebook_xsd/complexTypes/otherMatType.html), [typeOfOtherMaterial](https://docs.ddialliance.org/DDI-Codebook/2.6/xmlschema/schemas/codebook_xsd/elements/typeOfOtherMaterial.html).
