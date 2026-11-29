<script setup lang="ts">
withDefaults(defineProps<{ variante?: 'primaire' | 'secondaire'; type?: 'button' | 'submit' | 'reset'; desactive?: boolean }>(), {
  variante: 'primaire',
  type: 'button',
  desactive: false,
})
defineEmits<{ click: [evenement: MouseEvent] }>()
</script>

<template>
  <button
    :type="type"
    :disabled="desactive"
    :class="['ab-bouton', `ab-bouton--${variante}`]"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style>
.ab-bouton {
  font: var(--ab-graisse-forte) var(--ab-taille-texte) / 1.2 var(--ab-police);
  padding: var(--ab-espace-2) var(--ab-espace-3);
  border-radius: var(--ab-rayon);
  border: 1px solid transparent;
  cursor: pointer;
  transition: background-color var(--ab-duree), border-color var(--ab-duree);
}
.ab-bouton:focus-visible { outline: 2px solid var(--ab-couleur-focus); outline-offset: 2px; }
.ab-bouton:disabled { opacity: 0.5; cursor: not-allowed; }
.ab-bouton--primaire { background: var(--ab-couleur-primaire); color: var(--ab-couleur-sur-primaire); }
.ab-bouton--primaire:hover:not(:disabled) { background: var(--ab-couleur-primaire-survol); }
.ab-bouton--secondaire { background: transparent; color: var(--ab-couleur-texte); border-color: var(--ab-couleur-bordure); }
.ab-bouton--secondaire:hover:not(:disabled) { background: var(--ab-couleur-surface); }
</style>
