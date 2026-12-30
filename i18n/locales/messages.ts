import navigation from './en/navigation.json'
import global from './en/global.json'
import contact from './en/contact.json'
import writing from './en/writing.json'
import ng from './ng.json'

const en = { navigation, global, contact, writing }
export default { en, ng: { ...en, global: { ...global, ...ng } } }
