<script setup lang="ts">
import Card from '+/layout/Card.vue'
import HStack from '+/layout/HStack.vue'
import CardTitle from '+/utils/CardTitle.vue'
import SafeLink from '+/utils/SafeLink.vue'
import { MoreLinks } from '$/SocialLinks'
const { t } = useI18n()
</script>

<template>
  <Card :index="4" class="spaced">
    <CardTitle title="links.more" icon="solar:menu-dots-line-duotone" />

    <HStack>
      <a
        v-for="link in MoreLinks"
        :href="link.url"
        target="_blank"
        class="button"
      >
        <Icon :name="link.icon" />
        {{ link.name }}
      </a>
    </HStack>

    <h3>{{ t('links.playlists') }}</h3>
    <HStack>
      <SafeLink to="/playlists/ash26" class="button">
        <Icon name="solar:music-note-outline" />
        ash '26 ૮꒰ ˶> ༝ < ྀི˶꒱ა
      </SafeLink>

      <SafeLink to="/playlists/topsongs" class="button">
        <Icon name="solar:music-note-outline" />
        Top Songs
      </SafeLink>
    </HStack>
  </Card>
</template>
