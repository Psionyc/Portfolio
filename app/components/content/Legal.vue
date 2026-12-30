<template>
  <article class="wrap inner prose">
    <h1>
      <slot
        name="title"
        mdc-unwrap="p"
      />
    </h1>
    <div class="lede">
      <slot name="subtitle" />
    </div>
    <slot name="content" />
  </article>
</template>
