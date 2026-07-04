let ArticleCard = {
  props: ['postId'],
  data(){
    return {
      article: null
    }
  },
  async created(){
    const articleId = this.postId
    const res = await axios.get(`api/posts/${articleId}`)
    this.article = res.data
  }
}
