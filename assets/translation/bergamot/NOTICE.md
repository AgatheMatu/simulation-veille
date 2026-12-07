# Bergamot Translator

These unmodified application and WebAssembly files are from the
`@browsermt/bergamot-translator` 0.4.9 package. They are licensed under
MPL-2.0; see LICENSE. The corresponding source is available at
https://github.com/browsermt/bergamot-translator/tree/8cc5d0495479c9ec56eafafd6bcd7fb5b929ca98.

The engine downloads the published Bergamot and Mozilla Firefox Translations
models on demand. The Mozilla models are licensed under MPL-2.0 and referenced at
https://github.com/mozilla/translations. The files distributed in `../models/`
are the following unmodified released Mozilla model artifacts:

- Arabic: `en-ar/retrain_base-memory_G3CmhwG_TZext3cys-udHg`
- Azerbaijani: `en-az/h1-2025_fu1HFuR0QY-zVBcKYQkJIA`
- Persian: `en-fa/h1-2025_c_TYU1BOTByxOnnkAunO7g`
- Chinese (Simplified): `en-zh/llmaat_finetune10M_qe8_f2_ByQcSxGXQRqGi-UTxYE43g`

Inference takes place inside the site's Web Worker; draft text is not sent to
the model hosts.
