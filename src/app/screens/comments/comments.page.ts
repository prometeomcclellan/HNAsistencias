import { Component, OnInit, Input } from '@angular/core';
import { Client } from 'src/app/environments/clients';
import { Posts } from 'src/app/environments/posts';
import { CommentsByPost } from 'src/app/environments/comments';
import { NavParams } from '@ionic/angular';

@Component({
  selector: 'app-comments',
  templateUrl: './comments.page.html',
  styleUrls: ['./comments.page.scss'],
})
export class CommentsPage implements OnInit {
  @Input("Id") userId: any;
  commentsArray:any = [];
  commentsThisPost:any = [];
  postUserName:string | undefined;
  commentUserName:string | undefined;
  postUserPhoto:any; postUserId:any;
  daComment:any;
  //userId:any;
  constructor(public navParams : NavParams) {
//    alert(this.navParams.get('Id')+', '+this.navParams.get('pId'))
let postId = this.navParams.get('pId');
//alert('Estoy aca con el id '+postId)
this.postUserId = this.navParams.get('Id');


let daPost = Posts[postId];
this.postUserName = Client[this.postUserId].name;
this.postUserPhoto = Client[this.postUserId].profilePicture;
//alert('Estoy aca con la foto  de usuario '+this.postUserPhoto);

// Todo el grupo de comentarios sin filtro
    //console.dir(CommentsByPost)

    //alert(CommentsByPost.length)

    for (let index = 0; index < CommentsByPost.length; index++) {
      const element = CommentsByPost[index];
      //alert(element.postId == postId)

      if (element.postId == postId) {
        this.commentsThisPost = element.data;

        if (index === (CommentsByPost.length-1)) {
          console.log('Mis comentarios : ');
          console.dir(this.commentsThisPost);
        }
        
      }
      
    }

    // el grupo de comentarios por Id de Post
    

//console.log('Este es el post y sus comentarios : ');
//console.dir(this.commentsThisPost)

   /* 
    for (let index = 0; index < this.commentsArray.length; index++) {
      const element = this.commentsArray[index];
      this.commentsThisPost = element;
      
      console.dir(element)
      //alert(element.id+', '+element.postUserName)
    }
   
   */
  }
  ngOnInit() {
  }

  addComment(event:any){
    const query = event.target.value.toLowerCase();
    this.daComment = query;
    console.log(query)
  }

  submitComment(){
    if (this.daComment != undefined && this.daComment != null && this.daComment != "") {
      const commentData = {
        commentId: this.commentsThisPost.length+1,
        clientId: this.postUserId.toString(),
        clientName: this.postUserName,
        clientPhoto: this.postUserPhoto,
        commentText: this.daComment,
        searchTag: "Feria"
      }

      this.commentsThisPost.push(commentData);

      //alert(this.daComment.length) 
    }else{
      alert("No comments yet")
    }

    //
  }

  getComment(event:any){
    const query = event.target.value.toLowerCase();
    console.log(query)
  }

}
